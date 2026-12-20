"use client";

import { useEffect } from "react";
import { Moon, Sun } from "lucide-react";
import { THEME_KEY } from "@/lib/theme-script";

function storedTheme() {
  try {
    return localStorage.getItem(THEME_KEY);
  } catch {
    return null;
  }
}

export function ThemeToggle() {
  // Keep following the system setting until the visitor makes a choice.
  useEffect(() => {
    const system = window.matchMedia("(prefers-color-scheme: dark)");
    const follow = () => {
      if (!storedTheme()) document.documentElement.dataset.theme = system.matches ? "dark" : "light";
    };
    system.addEventListener("change", follow);
    return () => system.removeEventListener("change", follow);
  }, []);

  function toggle() {
    const root = document.documentElement;
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    try {
      localStorage.setItem(THEME_KEY, next);
    } catch {
      // Storage can be blocked. The theme still changes for this visit.
    }
  }

  // Both labels are rendered and CSS picks one, so the server markup is always right.
  return (
    <button
      type="button"
      onClick={toggle}
      className="grid size-11 place-items-center rounded-lg transition-colors hover:text-accent"
    >
      <span className="dark:hidden">
        <Moon className="size-5" strokeWidth={1.75} aria-hidden />
        <span className="sr-only">Switch to dark theme</span>
      </span>
      <span className="hidden dark:block">
        <Sun className="size-5" strokeWidth={1.75} aria-hidden />
        <span className="sr-only">Switch to light theme</span>
      </span>
    </button>
  );
}
