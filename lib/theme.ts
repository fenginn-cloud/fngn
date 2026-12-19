export type Theme = "light" | "dark";
export type ThemePreference = Theme | "system";

export const THEME_STORAGE_KEY = "fngn-theme";

/** Browser UI colour (address bar) per theme. Mirrors --background. */
export const THEME_COLOR: Record<Theme, string> = {
  light: "#FFFFFF",
  dark: "#0A0A0B",
};

/**
 * Runs inline in <head>, before the first paint, so the stored or system theme
 * is already on <html> when the page is drawn. Keep in sync with applyTheme().
 * It also creates the theme-color tag: if React rendered it, hydration would
 * add a second one whenever the script had changed its content.
 */
export const themeInitScript = `(function(){var d=document.documentElement,p="system",r;try{var s=localStorage.getItem("${THEME_STORAGE_KEY}");if(s==="light"||s==="dark")p=s}catch(e){}r=p!=="system"?p:window.matchMedia&&matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";d.setAttribute("data-theme",r);d.setAttribute("data-theme-pref",p);d.style.colorScheme=r;var m=document.createElement("meta");m.name="theme-color";m.content=r==="dark"?"${THEME_COLOR.dark}":"${THEME_COLOR.light}";document.head.appendChild(m)})()`;

export function readPreference(): ThemePreference {
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === "light" || saved === "dark") return saved;
  } catch {
    /* localStorage unavailable */
  }
  return "system";
}

export function resolveTheme(pref: ThemePreference): Theme {
  if (pref !== "system") return pref;
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

/** Writes the theme to the document. Colours switch at once, without fading. */
export function applyTheme(pref: ThemePreference) {
  const root = document.documentElement;
  const theme = resolveTheme(pref);
  root.setAttribute("data-theme-switching", "");
  root.setAttribute("data-theme", theme);
  root.setAttribute("data-theme-pref", pref);
  root.style.colorScheme = theme;
  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute("content", THEME_COLOR[theme]);
  // Flush styles while transitions are off, then turn them back on.
  void getComputedStyle(document.body).color;
  root.removeAttribute("data-theme-switching");
}
