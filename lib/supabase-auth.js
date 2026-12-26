import "server-only";

import { createServerClient } from "@supabase/ssr";
import { createClient } from "@supabase/supabase-js";
import { cookies } from "next/headers";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const publishableKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

export const supabaseConfigured = Boolean(url && publishableKey);

export function createSessionClient(cookieMethods) {
  return createServerClient(url, publishableKey, {
    cookies: cookieMethods,
    cookieOptions: { httpOnly: true, secure: process.env.NODE_ENV === "production" },
  });
}

export async function accountClient({ writable = false } = {}) {
  const cookieStore = await cookies();
  return createSessionClient({
    getAll: () => cookieStore.getAll(),
    setAll(cookiesToSet) {
      if (writable) {
        for (const { name, value, options } of cookiesToSet) {
          cookieStore.set(name, value, options);
        }
      }
    },
  });
}

export function createStatelessClient(key = publishableKey) {
  return createClient(url, key, {
    auth: { autoRefreshToken: false, detectSessionInUrl: false, persistSession: false },
  });
}
