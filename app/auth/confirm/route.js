import { accountClient, supabaseConfigured } from "../../../lib/supabase-auth.js";

export async function GET(request) {
  const params = request.nextUrl.searchParams;
  const tokenHash = params.get("token_hash");
  let location = "/account?status=confirmation-failed";

  if (supabaseConfigured && params.get("type") === "email" && tokenHash && tokenHash.length <= 512) {
    const client = await accountClient({ writable: true });
    const { error } = await client.auth.verifyOtp({ type: "email", token_hash: tokenHash });
    if (!error) location = "/account?status=confirmed";
  }

  return new Response(null, {
    status: 303,
    headers: { Location: location, "Cache-Control": "private, no-store", "Referrer-Policy": "no-referrer" },
  });
}
