import { NextResponse } from "next/server";
import { createSessionClient, supabaseConfigured } from "./lib/supabase-auth.js";

export async function proxy(request) {
  let response = NextResponse.next({ request });
  if (!supabaseConfigured) return response;

  const updatedCookies = new Map();
  const cacheHeaders = new Headers();
  const client = createSessionClient({
    getAll: () => request.cookies.getAll(),
    setAll(cookiesToSet, headers) {
      for (const cookie of cookiesToSet) {
        request.cookies.set(cookie.name, cookie.value);
        updatedCookies.set(cookie.name, cookie);
      }
      for (const [name, value] of Object.entries(headers)) cacheHeaders.set(name, value);

      response = NextResponse.next({ request });
      for (const { name, value, options } of updatedCookies.values()) {
        response.cookies.set(name, value, options);
      }
      cacheHeaders.forEach((value, name) => response.headers.set(name, value));
    },
  });

  await client.auth.getClaims().catch(() => null);
  return response;
}

export const config = {
  matcher: ["/((?!api/|_next/|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico)$).*)"],
};
