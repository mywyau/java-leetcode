"use client";

import { useEffect, useRef, useState } from "react";
import { useMockAccount } from "../components/MockAccount.jsx";

export default function AccountPreview() {
  const { account, updateAccount } = useMockAccount();
  const [creating, setCreating] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const noticeRef = useRef(null);

  useEffect(() => {
    if (notice) noticeRef.current?.focus();
  }, [notice]);

  function returnToLogin(profile) {
    const stored = updateAccount({ profile, signedIn: false });
    setCreating(false);
    setError("");
    let message = "";
    if (!profile) {
      message = stored ? "Demo account deleted." : "Demo account cleared for this visit. Browser storage is unavailable.";
    }
    setNotice(message);
  }

  if (!account) return <p className="account-note" role="status">Loading account…</p>;

  if (account.signedIn) {
    return (
      <>
        <section className="panel account-panel" aria-labelledby="account-profile-title">
          <h2 id="account-profile-title">Your profile</h2>
          <dl className="account-profile">
            <dt>Name</dt>
            <dd>{account.profile.name}</dd>
            <dt>Email</dt>
            <dd>{account.profile.email}</dd>
          </dl>
          <div>
            <button className="secondary-button" type="button" onClick={() => returnToLogin(account.profile)}>Sign out</button>
          </div>
        </section>

        <section className="panel account-panel" aria-labelledby="delete-account-title">
          <h2 id="delete-account-title">Delete account</h2>
          <p className="account-description">Remove your demo profile from this browser.</p>
          <div>
            <button className="secondary-button account-delete-button" type="button" onClick={() => {
              if (window.confirm("Delete your demo account from this browser?")) {
                returnToLogin(null);
              }
            }}>Delete account</button>
          </div>
        </section>
      </>
    );
  }

  function submit(event) {
    event.preventDefault();
    setError("");
    setNotice("");
    const data = new FormData(event.currentTarget);
    const email = String(data.get("email")).trim().toLowerCase();
    let profile = account.profile;

    if (creating) {
      const name = String(data.get("name")).trim();
      if (!name) {
        setError("Enter a name for your demo account.");
        return;
      }
      profile = { name, email };
    } else if (profile?.email !== email) {
      setError("Create a demo account with this email first.");
      return;
    }

    updateAccount({ profile, signedIn: true });
  }

  return (
    <section className="panel account-panel" aria-labelledby="account-form-title">
      <h2 id="account-form-title">{creating ? "Create account" : "Log in"}</h2>
      {notice ? <p className="account-description" role="status" tabIndex={-1} ref={noticeRef}>{notice}</p> : null}
      <form className="account-form" onSubmit={submit}>
        {creating ? (
          <label>
            Name
            <input name="name" type="text" autoComplete="name" maxLength={80} required />
          </label>
        ) : null}
        <label>
          Email
          <input name="email" type="email" autoComplete="email" defaultValue={account.profile?.email} maxLength={254} required />
        </label>
        {error ? <p className="account-error" role="alert">{error}</p> : null}
        <div className="account-actions">
          <button className="primary-button" type="submit">{creating ? "Create account" : "Log in"}</button>
          <button className="secondary-button" type="button" onClick={() => {
            setCreating((current) => !current);
            setError("");
            setNotice("");
          }}>{creating ? "Log in" : "Create account"}</button>
        </div>
      </form>
    </section>
  );
}
