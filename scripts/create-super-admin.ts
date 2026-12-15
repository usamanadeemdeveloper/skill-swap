// Makes an existing account the super admin. Sign up with SUPER_ADMIN_EMAIL first, then run:
// pnpm setup:super-admin
import { createScriptClient, requireEnv } from "./admin-client.ts";

const email = requireEnv("SUPER_ADMIN_EMAIL").toLowerCase();
const client = createScriptClient();

const { data, error } = await client.auth.admin.listUsers({ perPage: 1000 });
if (error) throw error;

const user = data.users.find((candidate) => candidate.email?.toLowerCase() === email);
if (!user) throw new Error("No account uses SUPER_ADMIN_EMAIL yet. Sign up with it first, then run this again.");
if (!user.email_confirmed_at) throw new Error("Confirm this account's email address first, then run this again.");

const { error: updateError } = await client.from("profiles").update({ role: "super_admin" }).eq("id", user.id);
if (updateError) throw updateError;

console.info("The super admin is ready.");
