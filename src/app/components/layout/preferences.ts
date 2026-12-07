const themeKey = "portfolio-theme";
const motionKey = "portfolio-motion";
const preferenceEvent = "portfolio-preference-change";
const reducedMotionQuery = "(prefers-reduced-motion: reduce)";

type Theme = "dark" | "light";

export const preferenceScript = `try {
  const theme = localStorage.getItem(${JSON.stringify(themeKey)});
  const motion = localStorage.getItem(${JSON.stringify(motionKey)});
  if (theme === 'light' || theme === 'dark') document.documentElement.dataset.theme = theme;
  if (motion === 'reduced' || motion === 'full') document.documentElement.dataset.motion = motion;
} catch {}`;

export function getTheme(): Theme {
  return document.documentElement.dataset.theme === "light" ? "light" : "dark";
}

export function isMotionReduced() {
  const motion = document.documentElement.dataset.motion;
  return motion ? motion === "reduced" : window.matchMedia(reducedMotionQuery).matches;
}

export function subscribePreferences(onChange: () => void) {
  const motion = window.matchMedia(reducedMotionQuery);
  motion.addEventListener("change", onChange);
  window.addEventListener(preferenceEvent, onChange);

  return () => {
    motion.removeEventListener("change", onChange);
    window.removeEventListener(preferenceEvent, onChange);
  };
}

function setPreference(name: "theme" | "motion", key: string, value: string) {
  document.documentElement.dataset[name] = value;

  try {
    localStorage.setItem(key, value);
  } catch {
    // The preference still applies for this visit when storage is unavailable.
  }

  window.dispatchEvent(new Event(preferenceEvent));
}

export function toggleTheme() {
  setPreference("theme", themeKey, getTheme() === "light" ? "dark" : "light");
}

export function toggleMotion() {
  setPreference("motion", motionKey, isMotionReduced() ? "full" : "reduced");
}
