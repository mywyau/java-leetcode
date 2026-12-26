"use server";

import { redirect } from "next/navigation";
import { accountClient, createStatelessClient, supabaseConfigured } from "../../lib/supabase-auth.js";

const passwordMinLength = 8;
const passwordMaxLength = 256;

function emailAndPassword(formData) {
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");
  return { email, password };
}

export async function signIn(formData) {
  if (!supabaseConfigured) redirect("/account");
  const { email, password } = emailAndPassword(formData);
  if (!email || email.length > 254 || !password || password.length > passwordMaxLength) {
    redirect("/account?status=login-failed");
  }

  const client = await accountClient({ writable: true });
  const { error } = await client.auth.signInWithPassword({ email, password });
  if (error?.code === "email_not_confirmed") redirect("/account?status=confirm-required");
  redirect(error ? "/account?status=login-failed" : "/account");
}

export async function signUp(formData) {
  if (!supabaseConfigured) redirect("/account");
  const { email, password } = emailAndPassword(formData);
  const name = String(formData.get("name") ?? "").trim();
  if (!email || email.length > 254 || !name || name.length > 80 ||
      password.length < passwordMinLength || password.length > passwordMaxLength) {
    redirect("/account?mode=signup&status=signup-failed");
  }

  const client = await accountClient({ writable: true });
  const { data, error } = await client.auth.signUp({ email, password, options: { data: { full_name: name } } });
  if (error) redirect("/account?mode=signup&status=signup-failed");
  redirect(data.session ? "/account" : "/account?status=check-email");
}

export async function signOut() {
  if (!supabaseConfigured) redirect("/account");
  const client = await accountClient({ writable: true });
  await client.auth.signOut({ scope: "local" });
  redirect("/account");
}

export async function deleteAccount(formData) {
  const secretKey = process.env.SUPABASE_SECRET_KEY;
  if (!supabaseConfigured || !secretKey) redirect("/account");
  const client = await accountClient({ writable: true });
  const { data: { user } } = await client.auth.getUser();
  if (!user?.email) redirect("/account");

  const password = String(formData.get("password") ?? "");
  if (!password || password.length > passwordMaxLength) redirect("/account?status=delete-password");

  const verifier = createStatelessClient();
  const { data, error } = await verifier.auth.signInWithPassword({ email: user.email, password });
  if (error || data.user?.id !== user.id) redirect("/account?status=delete-password");

  const admin = createStatelessClient(secretKey);
  const deletion = await admin.auth.admin.deleteUser(user.id);
  await verifier.auth.signOut({ scope: "local" });
  if (deletion.error) redirect("/account?status=delete-failed");

  await client.auth.signOut({ scope: "local" });
  redirect("/account?status=deleted");
}
