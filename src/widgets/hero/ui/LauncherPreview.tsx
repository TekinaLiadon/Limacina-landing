import {
  Card,
  IconCheck,
  IconMoon,
  IconPuzzle,
  IconSettings,
  IconTerminal,
  IconUserSkin,
} from "@/shared/ui";
import { SITE } from "@/shared/config";
import styles from "./LauncherPreview.module.css";

const SIDEBAR_ITEMS = [
  { label: "Аккаунты", Icon: IconUserSkin, active: true },
  { label: "Новый профиль", Icon: IconPuzzle, active: false },
  { label: "Настройки", Icon: IconSettings, active: false },
  { label: "Дебаг", Icon: IconTerminal, active: false },
];

const LAUNCH_STEPS = [
  { label: "Проверка Java", state: "done" as const },
  { label: "Скачивание файлов", state: "done" as const },
  { label: "Установка Fabric", state: "done" as const },
  { label: "Загрузка ресурсов", state: "active" as const },
  { label: "Запуск процесса игры", state: "pending" as const },
];

export function LauncherPreview() {
  return (
    <Card variant="float" className={styles.window}>
      <div className={styles.chrome}>
        <span className={styles.dots}>
          <i />
          <i />
          <i />
        </span>
        <span className={styles.chromeTitle}>Limacina</span>
        <span className={styles.themePill} aria-hidden="true">
          <IconMoon size={12} />
        </span>
      </div>

      <div className={styles.body}>
        <aside className={styles.sidebar}>
          {SIDEBAR_ITEMS.map(({ label, Icon, active }) => (
            <span
              key={label}
              className={active ? styles.navItemActive : styles.navItem}
            >
              <Icon size={15} />
              <span className={styles.navLabel}>{label}</span>
            </span>
          ))}
          <span className={styles.version}>v{SITE.version}</span>
        </aside>

        <div className={styles.main}>
          <span className={styles.accountLabel}>
            Текущий аккаунт · Steve
          </span>
          <h3 className={styles.launchTitle}>Подготовка запуска</h3>

          <div className={styles.progress}>
            <span className={styles.progressBar} />
          </div>

          <ul className={styles.steps}>
            {LAUNCH_STEPS.map((step) => (
              <li key={step.label} className={styles[step.state]}>
                {step.state === "done" ? (
                  <span className={styles.stepIcon}>
                    <IconCheck size={12} />
                  </span>
                ) : (
                  <span className={styles.stepDot} aria-hidden="true" />
                )}
                <span className={styles.stepLabel}>{step.label}</span>
              </li>
            ))}
          </ul>

          <p className={styles.hint}>
            Игра запускается — окно откроется автоматически
          </p>
        </div>
      </div>
    </Card>
  );
}
