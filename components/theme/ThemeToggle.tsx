"use client";

import { useEffect, useState } from "react";

/*
 * ML-04E — Light and dark theme (DEC-066).
 * The site follows the visitor's system setting until they choose; the choice is remembered on this device.
 * The attribute is set before first paint by the inline script in app/layout.tsx, so there is no flash.
 */

type Theme = "light" | "dark";
const KEY = "mn-theme";

const current = (): Theme => (document.documentElement.dataset.theme === "dark" ? "dark" : "light");

export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme | null>(null);

  useEffect(() => {
    // Reads the theme the inline script already applied; the button renders neutral until then.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setTheme(current());
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const follow = () => {
      let chosen: string | null = null;
      try { chosen = localStorage.getItem(KEY); } catch { /* storage unavailable */ }
      if (chosen) return;
      document.documentElement.dataset.theme = media.matches ? "dark" : "light";
      setTheme(current());
    };
    media.addEventListener("change", follow);
    return () => media.removeEventListener("change", follow);
  }, []);

  const toggle = () => {
    const next: Theme = current() === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem(KEY, next); } catch { /* storage unavailable: the choice lasts for this page */ }
    setTheme(next);
  };

  const dark = theme === "dark";
  return (
    <button aria-label={dark ? "Switch to light theme" : "Switch to dark theme"} aria-pressed={dark} className="mn-theme-toggle" onClick={toggle} title={dark ? "Light theme" : "Dark theme"} type="button">
      <svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18">
        {dark ? (
          <g fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="1.6"><circle cx="12" cy="12" r="4.2" /><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6" /></g>
        ) : (
          <path d="M20 14.6A8.2 8.2 0 0 1 9.4 4a8.2 8.2 0 1 0 10.6 10.6Z" fill="none" stroke="currentColor" strokeLinejoin="round" strokeWidth="1.6" />
        )}
      </svg>
    </button>
  );
}

// Resolves the theme before first paint: the visitor's saved choice, else the system setting.
export const themeScript = `(function(){var t=null;try{t=localStorage.getItem("${KEY}");}catch(e){}if(t!=="light"&&t!=="dark"){t=window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";}document.documentElement.dataset.theme=t;})();`;
