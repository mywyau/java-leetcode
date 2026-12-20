import { Analytics } from "@vercel/analytics/next";
import { cookies } from "next/headers";
import { appName } from "../lib/app-name.js";
import { getTheme, themeCookie } from "../lib/themes.js";
import SiteNavigation from "./components/SiteNavigation.jsx";
import ThemePicker from "./components/ThemePicker.jsx";
import "./globals.css";

export const metadata = {
  title: { default: appName, template: "%s | " + appName },
  description: "Practise programming in Java, Python, Scala, TypeScript, and Go in the browser.",
};

export default async function RootLayout({ children }) {
  const theme = getTheme((await cookies()).get(themeCookie)?.value);
  return (
    <html lang="en" data-theme={theme}>
      <body>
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
          </div>
        </header>
        {children}
        {process.env.VERCEL === "1" ? <Analytics /> : null}
      </body>
    </html>
  );
}
