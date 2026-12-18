import { cookies } from "next/headers";
import { getTheme, themeCookie } from "../lib/themes.js";
import ThemePicker from "./components/ThemePicker.jsx";
import "./globals.css";

export const metadata = {
  title: "Java Practice",
  description: "Browse exercises and run your Java checks.",
};

export default async function RootLayout({ children }) {
  const theme = getTheme((await cookies()).get(themeCookie)?.value);
  return (
    <html lang="en" data-theme={theme}>
      <body>
        <header className="topbar">
          <div className="brand">
            <span className="brand-mark" aria-hidden="true">{"{ }"}</span>
            <span>Java Practice</span>
          </div>
          <div className="topbar-controls">
            <ThemePicker initialTheme={theme} />
            <span className="workspace-status"><span aria-hidden="true" />Local workspace</span>
          </div>
        </header>
        {children}
      </body>
    </html>
  );
}
