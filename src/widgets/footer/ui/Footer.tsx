import { LINKS, NAV_LINKS, SITE } from "@/shared/config";
import {
  Container,
  IconDiscord,
  IconGithub,
  Logo,
} from "@/shared/ui";
import styles from "./Footer.module.css";

const RESOURCE_LINKS = [
  { label: "Документация", href: LINKS.docs },
  { label: "GitHub", href: LINKS.github },
  { label: "Discord", href: LINKS.discord },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <Container size="wide">
        <div className={styles.top}>
          <div className={styles.brand}>
            <Logo />
            <p className={styles.tagline}>{SITE.tagline}.</p>
            <div className={styles.social}>
              <a
                href={LINKS.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className={styles.socialLink}
              >
                <IconGithub size={20} />
              </a>
              <a
                href={LINKS.discord}
                target="_blank"
                rel="noreferrer"
                aria-label="Discord"
                className={styles.socialLink}
              >
                <IconDiscord size={20} />
              </a>
            </div>
          </div>

          <div className={styles.columns}>
            <nav className={styles.column} aria-label="Разделы">
              <span className={styles.columnTitle}>Навигация</span>
              {NAV_LINKS.map((link) => (
                <a key={link.id} href={link.href} className={styles.link}>
                  {link.label}
                </a>
              ))}
            </nav>

            <nav className={styles.column} aria-label="Ресурсы">
              <span className={styles.columnTitle}>Ресурсы</span>
              {RESOURCE_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className={styles.link}
                  target={link.href.startsWith("http") ? "_blank" : undefined}
                  rel={link.href.startsWith("http") ? "noreferrer" : undefined}
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>
        </div>

        <div className={styles.bottom}>
          <span>
            © {year} {SITE.name}. Проект не связан с Mojang и Microsoft.
          </span>
          <span className={styles.madeWith}>Сделано для сообщества Minecraft</span>
        </div>
      </Container>
    </footer>
  );
}
