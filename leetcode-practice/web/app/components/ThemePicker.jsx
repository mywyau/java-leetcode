"use client";

import { useState } from "react";
import { getTheme, themeCookie, themes } from "../../lib/themes.js";

export default function ThemePicker({ initialTheme }) {
  const [theme, setTheme] = useState(initialTheme);

  function changeTheme(event) {
    const nextTheme = getTheme(event.target.value);
    document.documentElement.dataset.theme = nextTheme;
    document.cookie = themeCookie + "=" + nextTheme + "; Path=/; Max-Age=31536000; SameSite=Lax";
    setTheme(nextTheme);
  }

  return (
    <div className="theme-picker">
      <label htmlFor="practice-theme">Theme</label>
      <select id="practice-theme" value={theme} onChange={changeTheme}>
        {themes.map(({ id, label }) => <option key={id} value={id}>{label}</option>)}
      </select>
    </div>
  );
}
