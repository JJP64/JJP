// Light / dark mode (HMX-014): shared by app/layout.tsx and the toggle button.

export type Theme = "light" | "dark";

// Key of the user's choice in localStorage.
export const THEME_KEY = "hmx:theme";

// Runs in <head> before the page is painted, so a dark page never flashes white.
// Saved choice first, otherwise the device setting (light or dark).
export const themeScript = `(function(){try{var t=localStorage.getItem("${THEME_KEY}");if(t!=="light"&&t!=="dark"){t=window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}document.documentElement.setAttribute("data-theme",t)}catch(e){}})()`;
