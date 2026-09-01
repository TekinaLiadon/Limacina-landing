import { useEffect, useState } from "react";
import { NAV_LINKS, LINKS } from "@/shared/config";
import { useMediaQuery, cn } from "@/shared/lib";
import {
  Button,
  Container,
  IconClose,
  IconGithub,
  IconMenu,
  Logo,
} from "@/shared/ui";
import { ThemeSwitcher } from "@/features/theme-switcher";
import { DownloadButton } from "@/features/download-launcher";
import styles from "./Header.module.css";

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const isDesktop = useMediaQuery("(min-width: 901px)");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (isDesktop) setMenuOpen(false);
  }, [isDesktop]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  return (
    <header className={cn(styles.header, scrolled && styles.scrolled)}>
      <Container size="wide" className={styles.inner}>
        <Logo />

        <nav className={styles.nav} aria-label="Основная навигация">
          {NAV_LINKS.map((link) => (
            <a key={link.id} href={link.href} className={styles.navLink}>
              {link.label}
            </a>
          ))}
        </nav>

        <div className={styles.actions}>
          <ThemeSwitcher />
          <a
            className={styles.iconButton}
            href={LINKS.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
          >
            <IconGithub size={20} />
          </a>
          <div className={styles.desktopCta}>
            <DownloadButton size="md" />
          </div>
          <button
            type="button"
            className={styles.burger}
            aria-label={menuOpen ? "Закрыть меню" : "Открыть меню"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <IconClose size={22} /> : <IconMenu size={22} />}
          </button>
        </div>
      </Container>

      <div
        className={cn(styles.drawer, menuOpen && styles.drawerOpen)}
        {...(!menuOpen && { inert: "" as unknown as boolean })}
      >
        <nav className={styles.drawerNav} aria-label="Мобильная навигация">
          {NAV_LINKS.map((link) => (
            <a
              key={link.id}
              href={link.href}
              className={styles.drawerLink}
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
        </nav>
        <div className={styles.drawerActions}>
          <DownloadButton size="lg" className={styles.drawerCta} />
          <Button
            variant="outline"
            href={LINKS.github}
            target="_blank"
            rel="noreferrer"
            leftIcon={<IconGithub size={18} />}
            fullWidth
          >
            GitHub
          </Button>
        </div>
      </div>
      {menuOpen && (
        <button
          className={styles.scrim}
          aria-label="Закрыть меню"
          onClick={() => setMenuOpen(false)}
        />
      )}
    </header>
  );
}
