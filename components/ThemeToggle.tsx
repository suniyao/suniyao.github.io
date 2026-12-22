"use client";

import { Moon, Sun } from "lucide-react";

function toggleTheme() {
  const root = document.documentElement;
  const theme = root.dataset.theme === "dark" ? "light" : "dark";
  root.dataset.theme = theme;
  try {
    localStorage.setItem("theme", theme);
  } catch {
    // Keep the current page usable when browser storage is disabled.
  }
}

export default function ThemeToggle() {
  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="-ml-2.5 grid size-10 shrink-0 cursor-pointer place-items-center rounded-full transition-colors hover:text-accent hover:bg-accent/10 focus-visible:outline-2 focus-visible:outline-offset-2"
    >
      <span className="dark:hidden">
        <Moon size={20} strokeWidth={1.6} aria-hidden="true" />
        <span className="sr-only">Switch to dark mode</span>
      </span>
      <span className="hidden dark:block">
        <Sun size={20} strokeWidth={1.6} aria-hidden="true" />
        <span className="sr-only">Switch to light mode</span>
      </span>
    </button>
  );
}
