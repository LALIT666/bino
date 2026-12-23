"use client";

import { useThemeStore } from "@/src/store/zustandPractice";

export default function Practice() {
  const theme = useThemeStore((state) => state.theme);
  const toggleTheme = useThemeStore((state) => state.toggleTheme);

  return (
    <div>
      <p>Theme: {theme}</p>

      <button type="button" onClick={toggleTheme}>
        Toggle Theme
      </button>
    </div>
  );
}
