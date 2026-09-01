import { useEffect, type ReactNode } from "react";
import { selectThemeMode, type ThemeMode } from "@/features/theme-switcher";
import { useAppSelector } from "@/app/store";

const THEME_COLOR: Record<ThemeMode, string> = {
  dark: "#05060f",
  light: "#eef1f8",
};

function applyTheme(mode: ThemeMode) {
  document.documentElement.setAttribute("data-theme", mode);

  const meta = document.querySelector<HTMLMetaElement>(
    'meta[name="theme-color"]',
  );
  if (meta) meta.content = THEME_COLOR[mode];
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const mode = useAppSelector(selectThemeMode);

  useEffect(() => {
    applyTheme(mode);
  }, [mode]);

  return <>{children}</>;
}
