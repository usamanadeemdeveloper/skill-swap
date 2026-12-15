// Adds fictional students, already confirmed, so the marketplace is not empty: pnpm setup:demo
// They sign in with <key>@demo.skillswap.test and DEMO_PASSWORD. Safe to run again.
import { createScriptClient, requireEnv } from "./admin-client.ts";
import { DEMO_EMAIL_DOMAIN } from "../src/constants/demo.constants.ts";
import { DEMO_STUDENTS } from "./demo-students.ts";

const password = requireEnv("DEMO_PASSWORD");
const client = createScriptClient();

const { data: skills, error: skillsError } = await client.from("skills").select("id, slug");
if (skillsError) throw skillsError;
const skillIds = new Map(skills.map(({ id, slug }) => [slug, id]));

const { data: existing, error: listError } = await client.auth.admin.listUsers({ perPage: 1000 });
if (listError) throw listError;

async function ensureAccount(key: string, fullName: string): Promise<string> {
  const email = `${key}@${DEMO_EMAIL_DOMAIN}`;
  const userId = existing.users.find((user) => user.email === email)?.id;
  if (userId) {
    const { error } = await client.auth.admin.updateUserById(userId, { password });
    if (error) throw error;
    return userId;
  }

  const { data, error } = await client.auth.admin.createUser({
    email,
    password,
    email_confirm: true,
    user_metadata: { full_name: fullName },
  });
  if (error) throw error;
  return data.user.id;
}

for (const student of DEMO_STUDENTS) {
  const userId = await ensureAccount(student.key, student.fullName);

  const { error: profileError } = await client
    .from("profiles")
    .update({
      full_name: student.fullName,
      department: student.department,
      semester: student.semester,
      bio: student.bio,
      // These addresses do not exist, so never email them.
      email_notifications: false,
    })
    .eq("id", userId);
  if (profileError) throw profileError;

  const rows = (["offered", "wanted"] as const).flatMap((kind) =>
    student[kind].map(([slug, level]) => {
      const skillId = skillIds.get(slug);
      if (!skillId) throw new Error(`Unknown skill: ${slug}`);
      return { profile_id: userId, skill_id: skillId, kind, level };
    }),
  );
  const { error: skillError } = await client.from("profile_skills").upsert(rows);
  if (skillError) throw skillError;
}

// A normal admin, not the super admin, so it can never appoint or remove admins.
const adminId = await ensureAccount("admin", "Admin Demo");
const { error: adminError } = await client
  .from("profiles")
  .update({
    full_name: "Admin Demo",
    department: "Student Affairs",
    semester: 8,
    role: "admin",
    email_notifications: false,
  })
  .eq("id", adminId);
if (adminError) throw adminError;

console.info(`${DEMO_STUDENTS.length} demo students and 1 demo admin are ready.`);
