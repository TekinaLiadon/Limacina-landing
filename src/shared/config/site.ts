export const SITE = {
  name: "Limacina",
  tagline: "Лаунчер Minecraft нового поколения",
  description:
    "Лаунчер Minecraft для серверов Limacina и одиночной игры: версия, сборка и моды приходят с сервера автоматически, скины и модели — с 3D-просмотром, а Java установится сама.",
  version: "1.3.0",
} as const;

export const LINKS = {
  github: "https://github.com/limacina",
  discord: "https://discord.gg/limacina",
  docs: "#docs",
} as const;

export const NAV_LINKS = [
  { id: "features", label: "Возможности", href: "#features" },
  { id: "showcase", label: "Скины и модели", href: "#showcase" },
  { id: "download", label: "Скачать", href: "#download" },
  { id: "faq", label: "Вопросы", href: "#faq" },
] as const;
