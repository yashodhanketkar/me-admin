import { useEffect } from "react";

import { useThemeStore } from "../store/theme";

export const ThemeProvider = ({ children }: { children: React.ReactNode }) => {
  const theme = useThemeStore((state) => state.theme);

  useEffect(() => {
    const root = window.document.documentElement;
    root.classList.remove("dark", "light", "system");
    root.classList.add(theme!);
  }, [theme]);

  return <>{children}</>;
};
