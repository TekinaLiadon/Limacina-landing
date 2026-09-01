import type { KeyboardEvent, ReactNode } from "react";
import { useAppDispatch, useAppSelector } from "@/app/store";
import { cn } from "@/shared/lib";
import { IconMoon, IconSun } from "@/shared/ui";
import { selectThemeMode, setTheme, type ThemeMode } from "../model/themeSlice";
import styles from "./ThemeSwitcher.module.css";

const OPTIONS: { value: ThemeMode; label: string; icon: ReactNode }[] = [
  { value: "light", label: "Светлая тема", icon: <IconSun size={16} /> },
  { value: "dark", label: "Тёмная тема", icon: <IconMoon size={16} /> },
];

export function ThemeSwitcher({ className }: { className?: string }) {
  const mode = useAppSelector(selectThemeMode);
  const dispatch = useAppDispatch();

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    dispatch(setTheme(mode === "dark" ? "light" : "dark"));
  };

  return (
    <div
      className={cn(styles.switcher, className)}
      role="radiogroup"
      aria-label="Переключатель темы"
      onKeyDown={onKeyDown}
    >
      <span
        className={styles.thumb}
        data-mode={mode}
        aria-hidden="true"
      />
      {OPTIONS.map((option) => (
        <button
          key={option.value}
          type="button"
          role="radio"
          aria-checked={mode === option.value}
          aria-label={option.label}
          title={option.label}
          tabIndex={mode === option.value ? 0 : -1}
          className={cn(styles.segment, mode === option.value && styles.active)}
          onClick={() => dispatch(setTheme(option.value))}
        >
          {option.icon}
        </button>
      ))}
    </div>
  );
}
