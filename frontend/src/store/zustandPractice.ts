import { create } from "zustand";

type ThemeStore = {
  theme: "dark" | "light";
  toggleTheme: () => void;
};

export const useThemeStore = create<ThemeStore>(function (set) {
  return {
    theme: "dark",

    toggleTheme: function () {
      set(function (state) {
        return {
          theme: state.theme === "dark" ? "light" : "dark",
        };
      });
    },
  };
});

export const useThemeStore2 = create<ThemeStore>((set) => ({
  theme: "dark",
  toggleTheme: () =>
    set((state) => ({ theme: state.theme === "dark" ? "light" : "dark" })),
}));
