"use client";

import { createContext, useContext, useEffect, useState } from "react";

const AccountContext = createContext(null);
const storageKey = "one-small-refactor:mock-account";
const signedOut = { profile: null, signedIn: false };

export function MockAccountProvider({ children }) {
  const [account, setAccount] = useState(null);

  useEffect(() => {
    let restored = signedOut;
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey));
      const { name, email } = saved?.profile ?? {};
      if (typeof name === "string" && typeof email === "string") {
        restored = { profile: { name, email }, signedIn: saved.signedIn === true };
      }
    } catch {
      // The preview still works for this visit when storage is unavailable.
    }
    setAccount(restored);
  }, []);

  function updateAccount(next) {
    setAccount(next);
    try {
      if (next.profile) localStorage.setItem(storageKey, JSON.stringify(next));
      else localStorage.removeItem(storageKey);
      return true;
    } catch {
      // Keep the in-memory account for this visit.
      return false;
    }
  }

  return <AccountContext.Provider value={{ account, updateAccount }}>{children}</AccountContext.Provider>;
}

export function useMockAccount() {
  return useContext(AccountContext);
}
