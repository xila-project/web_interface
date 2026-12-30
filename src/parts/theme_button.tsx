"use client";

import { useSyncExternalStore } from "react";

import { Button } from "#ui/button";

type Theme = "light" | "dark";

const systemScheme = () => matchMedia("(prefers-color-scheme: dark)");

/** The theme that the page shows: the selected theme, or the theme of the system. */
function currentTheme(): Theme {
  const selected = document.documentElement.dataset["theme"];
  if (selected === "light" || selected === "dark") return selected;
  return systemScheme().matches ? "dark" : "light";
}

function subscribe(onChange: () => void): () => void {
  const scheme = systemScheme();
  const observer = new MutationObserver(onChange);
  scheme.addEventListener("change", onChange);
  observer.observe(document.documentElement, {
    attributeFilter: ["data-theme"],
  });
  return () => {
    scheme.removeEventListener("change", onChange);
    observer.disconnect();
  };
}

/** Shows a theme and keeps it for the next visit. */
function select(theme: Theme): void {
  document.documentElement.dataset["theme"] = theme;
  try {
    localStorage.setItem("theme", theme);
  } catch {
    // A frame with a sandbox has no store.
  }
}

/** Changes between the light and the dark theme. */
export function ThemeButton({
  labels,
  className,
}: {
  /** What the button does: the name of the theme that it selects. */
  labels: Readonly<Record<Theme, string>>;
  className?: string;
}) {
  const theme = useSyncExternalStore(subscribe, currentTheme, () => "light");
  const other = theme === "dark" ? "light" : "dark";
  return (
    <Button
      variant="ghost"
      size="icon"
      className={className}
      aria-label={labels[other]}
      title={labels[other]}
      onClick={() => select(other)}
    >
      <svg width="18" height="18" viewBox="0 0 20 20" aria-hidden="true">
        <circle
          cx="10"
          cy="10"
          r="7.25"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <path d="M10 2.75a7.25 7.25 0 0 1 0 14.5z" fill="currentColor" />
      </svg>
    </Button>
  );
}
