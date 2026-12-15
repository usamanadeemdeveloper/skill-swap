# Database Design

PostgreSQL on Supabase. Status: **approved**. The `role` column was added afterwards, with the super admin request.

## 1. ERD

![SkillSwap ERD](./erd.png)

```mermaid
erDiagram
    AUTH_USERS ||--|| PROFILES : "has"
    CATEGORIES ||--o{ SKILLS : "groups"
    PROFILES ||--o{ PROFILE_SKILLS : "offers or wants"
    SKILLS ||--o{ PROFILE_SKILLS : "listed in"
    PROFILES ||--o{ EXCHANGES : "creates"
    EXCHANGES ||--|{ EXCHANGE_LESSONS : "contains"
    PROFILES ||--o{ EXCHANGE_LESSONS : "teaches"
    PROFILES ||--o{ EXCHANGE_LESSONS : "learns"
    SKILLS ||--o{ EXCHANGE_LESSONS : "taught in"
    EXCHANGES ||--o{ MESSAGES : "has chat"
    PROFILES ||--o{ MESSAGES : "sends"
    EXCHANGE_LESSONS ||--o| REVIEWS : "rated by learner"

    AUTH_USERS {
        uuid id PK
    }
    PROFILES {
        uuid id PK, FK
        text full_name
        text department
        smallint semester
        text bio
        text avatar_url
        user_role role
        boolean email_notifications
        timestamptz suspended_at
        timestamptz created_at
        timestamptz updated_at
    }
    CATEGORIES {
        smallint id PK
        text name UK
        text slug UK
    }
    SKILLS {
        integer id PK
        smallint category_id FK
        text name UK
        text slug UK
    }
    PROFILE_SKILLS {
        uuid profile_id PK, FK
        integer skill_id PK, FK
        skill_kind kind
        skill_level level
    }
    EXCHANGES {
        uuid id PK
        uuid created_by FK
        exchange_status status
        text message
        timestamptz created_at
        timestamptz updated_at
    }
    EXCHANGE_LESSONS {
        uuid id PK
        uuid exchange_id FK
        uuid teacher_id FK
        uuid learner_id FK
        integer skill_id FK
        timestamptz accepted_at
        timestamptz completed_at
        timestamptz last_read_at
        jsonb learning_plan
    }
    MESSAGES {
        bigint id PK
        uuid exchange_id FK
        uuid sender_id FK
        text body
        timestamptz created_at
    }
    RATE_LIMITS {
        text key PK
        integer request_count
        timestamptz window_ends_at
    }
    REVIEWS {
        uuid lesson_id PK, FK
        smallint rating
        text comment
        timestamptz created_at
    }
```

`AUTH_USERS` is managed by Supabase. We create the other **9 tables**. `RATE_LIMITS` stands alone because it also covers visitors who have not signed in.

## 2. Why each table exists

| Table | Reason |
| --- | --- |
| `profiles` | Student information that other signed-in students can see |
| `categories` | Powers category filters without repeating names on every skill |
| `skills` | One shared list, so "Python" and "python programming" cannot become different skills and break matching |
| `profile_skills` | Links students and skills. One table holds both offered and wanted skills |
| `exchanges` | One record from request to completion, so nothing is copied when a request is accepted |
| `exchange_lessons` | Who teaches whom, and what. Supports two-way and three-way swaps with the same structure |
| `messages` | Chat history. Each message belongs to an exchange |
| `reviews` | Exists only after completion, and is public while lessons stay private |
| `rate_limits` | Temporary request counters, so limits need no extra service |

**Tables we avoid:** separate offered and wanted tables, separate requests and exchanges tables, conversations (each exchange is one conversation), learning plans (a column on the lesson), roles (a column on the profile, because each student has exactly one), email logs (structured server logs) and AI chat history (not stored, for privacy).

## 3. How exchanges work

The example from the question paper is one exchange with two lessons:

| Lesson | Teacher | Learner | Skill |
| --- | --- | --- | --- |
| 1 | Student A | Student B | Graphic Designing |
| 2 | Student B | Student A | Python Programming |

A three-way swap has three lessons: A to B, B to C and C to A.

Each student teaches exactly one lesson per exchange, so their acceptance, completion and last-read chat times are stored on the lesson they teach. Unread counts come from `last_read_at`.

```mermaid
stateDiagram-v2
    [*] --> pending: request sent
    pending --> accepted: everyone accepts
    pending --> rejected: anyone rejects
    pending --> cancelled: sender withdraws
    accepted --> completed: everyone confirms
    rejected --> [*]
    cancelled --> [*]
    completed --> [*]
```

Sending a request counts as the sender's acceptance.

## 4. Data rules

| Rule | Enforced by |
| --- | --- |
| A student cannot offer and want the same skill | Primary key `(profile_id, skill_id)` |
| A student teaches once and learns once per exchange | Unique `(exchange_id, teacher_id)` and `(exchange_id, learner_id)` |
| Nobody teaches themselves | Check `teacher_id <> learner_id` |
| One review per lesson, rated 1 to 5 | Primary key `lesson_id` and a check |
| Text lengths and semester range | Checks, matching the Zod schemas |
| Lessons form a complete loop of 2 or 3 students | `create_exchange` function |
| Each teacher offers the skill, and each learner wants it | `create_exchange` function |
| No duplicate open request for the same students and skills | `create_exchange` function, with a lock |
| Only valid status changes | Exchange functions |
| Chat only in accepted or completed exchanges, by members | RLS on `messages` |
| Students cannot lift their own suspension or change their role | No update permission on `suspended_at` or `role` |
| Only one super admin | Partial unique index on `role` |
| Only the super admin changes roles | `set_user_role` function |

Creating or changing an exchange touches several rows. Small PostgreSQL functions do this in one transaction, so it fully succeeds or changes nothing. Repositories call them, and services still own the user-facing rules.

**Deletion:** skills and categories in use cannot be deleted. Neither can a profile with exchange history, because that would damage a partner's record.

## 5. Matching

Matching is calculated live, so it is never out of date and needs no table.

1. Find students who offer a skill I want.
2. Keep those who want a skill I offer.
3. Rank by number of complementary skills, then teaching level.
4. Return the matching skills, so the interface can explain the recommendation.

Three-way swaps use the same data with one extra student in the loop.

## 6. Indexes

Primary keys and unique constraints are indexed automatically. We add:

| Index | Used for |
| --- | --- |
| `profile_skills (skill_id, kind, profile_id)` | Marketplace, filters and matching |
| `skills (category_id)` | Category filter |
| `exchange_lessons (teacher_id, exchange_id)` | Dashboard, as teacher |
| `exchange_lessons (learner_id, exchange_id)` | Dashboard, as learner |
| `exchange_lessons (skill_id)` | Foreign key |
| `exchanges (created_by)` | Foreign key |
| `messages (exchange_id, id)` | Chat pages and unread counts |
| `messages (sender_id)` | Foreign key |

Lists are paginated. The 500 ms target will be measured on the deployed app.

## 7. Row Level Security

| Table | Read | Write |
| --- | --- | --- |
| `categories`, `skills` | Everyone | Admins |
| `profiles`, `profile_skills` | Signed-in students | Owner. Only admins change `suspended_at`, and only the super admin changes `role` |
| `exchanges`, `exchange_lessons` | Members of the exchange | Through functions only |
| `messages` | Members of the exchange, not admins | Members send, once accepted. No editing or deleting |
| `reviews` | Signed-in students | The learner, after completion. Admins can remove |
| `rate_limits` | Nobody | Server only, through one function |

- Functions check `auth.uid()` themselves and never trust a user ID sent by the browser.
- A helper function checks exchange membership, which avoids policies that call each other endlessly.
- Suspended students are hidden from the marketplace and matching, and cannot send requests or messages.
- Reading a student's ratings goes through a function that returns only the rating, comment and date, not the private lesson.

**Rate limits:** one function adds to a counter, or restarts it when its time window has ended, in a single step. Simultaneous requests therefore cannot slip past the limit. Only the server can call it, so nobody can use up another student's limit. Expired rows are deleted regularly.

## 8. Approved decisions

1. **Chat access:** chat opens once everyone accepts, which prevents unwanted messages. The request itself can include a short message.
2. **Cancelled status:** lets the sender withdraw a pending request. This adds one status to the original plan.
3. **Managed skill list:** students choose from a prepared list. Only admins add skills.
4. **Completion:** everyone must confirm before an exchange is completed and can be rated.
5. **Private chats:** admins can suspend students but cannot read their conversations.
