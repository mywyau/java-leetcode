import { Analytics } from "@vercel/analytics/next";
import { cookies } from "next/headers";
import Link from "next/link";
import { appName } from "../lib/app-name.js";
import { accountClient, supabaseConfigured } from "../lib/supabase-auth.js";
import { getTheme, themeCookie } from "../lib/themes.js";
import { MockAccountProvider } from "./components/MockAccount.jsx";
import SiteNavigation, { AccountLink } from "./components/SiteNavigation.jsx";
import ThemePicker from "./components/ThemePicker.jsx";
import "./globals.css";

export const metadata = {
  title: { default: appName, template: "%s | " + appName },
  description: "Practise programming in Java, Python, Scala, TypeScript, and Go in the browser.",
};

export default async function RootLayout({ children }) {
  const theme = getTheme((await cookies()).get(themeCookie)?.value);
  let signedIn;
  if (supabaseConfigured) {
    const client = await accountClient();
    const result = await client.auth.getClaims().catch(() => null);
    signedIn = Boolean(result?.data?.claims?.sub);
  }

  const content = (
    <>
      <header className="topbar">
        <div className="topbar-main">
          <a className="brand" href="/" aria-label={appName + " home"}>
            <span className="brand-mark" aria-hidden="true">{"{}"}</span>
            <span className="brand-name">
              <span>O</span>
              <span>S</span>
              <span>R</span>
            </span>
          </a>
          <SiteNavigation />
        </div>
        <div className="topbar-controls">
          <ThemePicker initialTheme={theme} />
          <span className="workspace-status"><span aria-hidden="true" />Local workspace</span>
          <AccountLink signedIn={signedIn} />
        </div>
      </header>
      <div className="site-content">{children}</div>
    </>
  );

  return (
    <html lang="en" data-theme={theme}>
      <body>
        {supabaseConfigured ? content : <MockAccountProvider>{content}</MockAccountProvider>}
        <footer className="site-footer">
          <div className="site-footer-inner">
            <Link className="site-footer-name" href="/">{appName}</Link>
            <nav aria-label="Footer navigation">
              <Link href="/topics">Practice</Link>
              <Link href="/big-o">Big O quiz</Link>
              <Link href="/system-design">System Design</Link>
            </nav>
          </div>
        </footer>
        {process.env.VERCEL === "1" ? <Analytics /> : null}
      </body>
    </html>
  );
}
