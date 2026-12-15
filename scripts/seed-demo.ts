// Adds fictional students, already confirmed, so the marketplace is not empty: pnpm setup:demo
// They sign in with <key>@demo.skillswap.test and DEMO_PASSWORD. Safe to run again.
import { createScriptClient, requireEnv } from "./admin-client.ts";
import { DEMO_STUDENTS } from "./demo-students.ts";

const password = requireEnv("DEMO_PASSWORD");
const client = createScriptClient();

const { data: skills, error: skillsError } = await client.from("skills").select("id, slug");
if (skillsError) throw skillsError;
const skillIds = new Map(skills.map(({ id, slug }) => [slug, id]));

const { data: existing, error: listError } = await client.auth.admin.listUsers({ perPage: 1000 });
if (listError) throw listError;

for (const student of DEMO_STUDENTS) {
  const email = `${student.key}@demo.skillswap.test`;
  let userId = existing.users.find((user) => user.email === email)?.id;

  if (!userId) {
    const { data, error } = await client.auth.admin.createUser({
      email,
      password,
      email_confirm: true,
      user_metadata: { full_name: student.fullName },
    });
    if (error) throw error;
    userId = data.user.id;
  }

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

console.info(`${DEMO_STUDENTS.length} demo students are ready.`);
