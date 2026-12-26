import Link from "next/link";
import { accountClient, supabaseConfigured } from "../../lib/supabase-auth.js";
import AccountPreview from "./AccountPreview.jsx";
import { deleteAccount, signIn, signOut, signUp } from "./actions.js";

export const metadata = { title: "Account" };

const notices = new Map([
  ["check-email", "Check your inbox for a confirmation link. Open it to finish creating your account."],
  ["confirmed", "Your email address is confirmed."],
  ["deleted", "Your account has been deleted."],
]);

const errors = new Map([
  ["login-failed", "Could not log in. Check your email and password and try again."],
  ["confirm-required", "Confirm your email address before logging in. Check your inbox for the confirmation link."],
  ["signup-failed", "Could not create your account. Check your details and use a password of at least 8 characters."],
  ["confirmation-failed", "Could not confirm your email. The link may have expired or already been used."],
  ["delete-password", "Could not verify your password. Try again."],
  ["delete-failed", "Could not delete your account. Try again later."],
]);

function AccountForm({ creating, status }) {
  const notice = notices.get(status);
  const error = errors.get(status);

  return (
    <section className="panel account-panel" aria-labelledby="account-form-title">
      <h2 id="account-form-title">{creating ? "Create account" : "Log in"}</h2>
      {notice ? <p className="account-description" role="status">{notice}</p> : null}
      {error ? <p className="account-error" role="alert">{error}</p> : null}
      <form className="account-form" key={creating ? "signup" : "login"} action={creating ? signUp : signIn}>
        {creating ? (
          <label>
            Name
            <input name="name" type="text" autoComplete="name" maxLength={80} required />
          </label>
        ) : null}
        <label>
          Email
          <input name="email" type="email" autoComplete="email" maxLength={254} required />
        </label>
        <label>
          Password
          <input name="password" type="password" autoComplete={creating ? "new-password" : "current-password"}
            minLength={creating ? 8 : undefined} maxLength={256} required />
        </label>
        <div className="account-actions">
          <button className="primary-button" type="submit">{creating ? "Create account" : "Log in"}</button>
          <Link className="secondary-button account-action-link" href={creating ? "/account" : "/account?mode=signup"}>
            {creating ? "Log in" : "Create account"}
          </Link>
        </div>
      </form>
    </section>
  );
}

function AccountProfile({ user, status }) {
  const name = user.user_metadata?.full_name;
  const error = errors.get(status);
  const notice = notices.get(status);

  return (
    <>
      <section className="panel account-panel" aria-labelledby="account-profile-title">
        <h2 id="account-profile-title">Your profile</h2>
        {notice ? <p className="account-description" role="status">{notice}</p> : null}
        <dl className="account-profile">
          {typeof name === "string" && name ? <><dt>Name</dt><dd>{name}</dd></> : null}
          <dt>Email</dt><dd>{user.email}</dd>
        </dl>
        <form action={signOut}>
          <button className="secondary-button" type="submit">Sign out</button>
        </form>
      </section>
      <section className="panel account-panel" aria-labelledby="delete-account-title">
        <h2 id="delete-account-title">Delete account</h2>
        {process.env.SUPABASE_SECRET_KEY ? (
          <>
            <p className="account-description">Enter your password to permanently delete your account.</p>
            {error ? <p className="account-error" role="alert">{error}</p> : null}
            <form className="account-form" action={deleteAccount}>
              <label>
                Current password
                <input name="password" type="password" autoComplete="current-password" maxLength={256} required />
              </label>
              <div>
                <button className="secondary-button account-delete-button" type="submit">Permanently delete account</button>
              </div>
            </form>
          </>
        ) : <p className="account-description">Account deletion is unavailable on this deployment.</p>}
      </section>
    </>
  );
}

export default async function AccountPage({ searchParams }) {
  const { mode, status } = await searchParams;
  let account = <>
    <p className="account-note">Try the account preview with a demo email. Your profile is stored in this browser.</p>
    <AccountPreview />
  </>;

  if (supabaseConfigured) {
    const client = await accountClient();
    const { data } = await client.auth.getUser();
    account = data.user ? <AccountProfile user={data.user} status={status} /> : <AccountForm creating={mode === "signup"} status={status} />;
  }

  return (
    <main className="practice-home account-page">
      <header className="topics-header">
        <h1>Account</h1>
      </header>
      {account}
    </main>
  );
}
