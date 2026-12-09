"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

export function ThemeToggle() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    let savedTheme: string | null;

    try {
      savedTheme = window.localStorage.getItem("ditto-theme");
    } catch (error) {
      console.error("Unable to read the saved theme preference.", error);
      setIsDark(document.documentElement.classList.contains("dark"));
      return;
    }

    const shouldUseDarkTheme = savedTheme === "dark";
    document.documentElement.classList.toggle("dark", shouldUseDarkTheme);
    setIsDark(shouldUseDarkTheme);
  }, []);

  function toggleTheme() {
    const nextIsDark = !document.documentElement.classList.contains("dark");
    document.documentElement.classList.toggle("dark", nextIsDark);
    setIsDark(nextIsDark);

    try {
      window.localStorage.setItem("ditto-theme", nextIsDark ? "dark" : "light");
    } catch (error) {
      console.error("Unable to save the theme preference.", error);
    }
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
      aria-pressed={isDark}
      title={`Switch to ${isDark ? "light" : "dark"} mode`}
      className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-lightgrey-border bg-white text-navy transition-colors hover:bg-lightgrey focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coolblue focus-visible:ring-offset-2"
    >
      {isDark ? (
        <Sun className="h-4 w-4" aria-hidden="true" />
      ) : (
        <Moon className="h-4 w-4" aria-hidden="true" />
      )}
    </button>
  );
}
