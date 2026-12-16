"use client";

import { useTheme } from "@/components/ThemeProvider";
import { Sun, Moon } from "lucide-react";

export default function ThemeToggle() {
  const { theme, toggle } = useTheme();
  const isDark = theme === "dark";

  return (
    <div className="theme-rail" aria-label="Theme toggle" role="complementary">
      {/* Glow track line */}
      <div className="theme-rail-line" />

      {/* Toggle button */}
      <button
        onClick={toggle}
        className={`theme-rail-btn${isDark ? "" : " theme-rail-btn--light"}`}
        aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
        title={isDark ? "Light mode" : "Dark mode"}
      >
        {/* Animated icon */}
        <span className={`theme-rail-icon theme-rail-icon--sun${!isDark ? " active" : ""}`}>
          <Sun size={15} strokeWidth={2.5} />
        </span>
        <span className={`theme-rail-icon theme-rail-icon--moon${isDark ? " active" : ""}`}>
          <Moon size={15} strokeWidth={2.5} />
        </span>

        {/* Glow ring on hover */}
        <span className="theme-rail-ring" />
      </button>

      {/* Label — rotated text */}
      <span className="theme-rail-label">
        {isDark ? "DARK" : "LIGHT"}
      </span>

    </div>
  );
}
