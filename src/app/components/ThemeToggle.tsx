"use client";

import * as React from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false);

  // Avoid hydration mismatch by only rendering after mount
  React.useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="flex h-10 w-10 items-center justify-center rounded-full text-[#6B7280]">
        <div className="h-5 w-5 animate-pulse rounded-full bg-gray-200 dark:bg-gray-800" />
      </div>
    );
  }

  const isDark = theme === "dark";

  return (
    <button
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label="Toggle Stealth Mode"
      className="relative flex h-10 w-10 items-center justify-center rounded-full text-[#6B7280] transition-colors duration-200 hover:bg-[#F3F4F6] hover:text-[#111827] dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-gray-100"
    >
      <Sun
        size={20}
        strokeWidth={1.5}
        className={`absolute transition-all duration-300 ${
          isDark ? "rotate-90 scale-0 opacity-0" : "rotate-0 scale-100 opacity-100"
        }`}
      />
      <Moon
        size={20}
        strokeWidth={1.5}
        className={`absolute transition-all duration-300 ${
          isDark ? "rotate-0 scale-100 opacity-100" : "-rotate-90 scale-0 opacity-0"
        }`}
      />
    </button>
  );
}
