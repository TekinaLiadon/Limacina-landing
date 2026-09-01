import type { FaqItem, ShowcaseItem, Stat } from "./types";
import { IconCube, IconPalette, IconUserSkin } from "@/shared/ui";

export const STATS: Stat[] = [
  { id: "mc", value: "1.13+", label: "Версии Minecraft" },
  { id: "loaders", value: "4", label: "Загрузчика модов" },
  { id: "java", value: "13", label: "Дистрибутивов Java" },
  { id: "themes", value: "10", label: "Тем оформления" },
];

export const SHOWCASE: ShowcaseItem[] = [
  {
    id: "skins",
    title: "Просмотр скинов",
    subtitle: "3D-предпросмотр с поворотом и зумом, загрузка .png прямо в лаунчере",
    accent: "#663af3",
    Icon: IconUserSkin,
  },
  {
    id: "models",
    title: "Модели CPM",
    subtitle: "Custom Player Models: вьюер с управлением слоями и загрузкой моделей",
    accent: "#027dea",
    Icon: IconCube,
  },
  {
    id: "themes",
    title: "Темы оформления",
    subtitle: "Пять тем — от «Стандартной» до «Монолога», каждая с тёмной и светлой версией",
    accent: "#269684",
    Icon: IconPalette,
  },
];

export const FAQ: FaqItem[] = [
  {
    id: "free",
    question: "Limacina бесплатный?",
    answer:
      "Да, лаунчер бесплатный: скачайте сборку для своей платформы и войдите в аккаунт сервера.",
  },
  {
    id: "platforms",
    question: "Какие платформы поддерживаются?",
    answer:
      "Сейчас доступны сборки для Windows и Linux. Версия для macOS находится в активной разработке и выйдет в ближайшем обновлении.",
  },
  {
    id: "versions",
    question: "Какие версии Minecraft и загрузчики поддерживаются?",
    answer:
      "Версии от 1.13 и новее, включая снапшоты. Для одиночных профилей доступны загрузчики Vanilla, Fabric, Forge и NeoForge с выбором версии.",
  },
  {
    id: "accounts",
    question: "Как работает авторизация?",
    answer:
      "Серверы Limacina используют собственную авторизацию: зарегистрируйтесь прямо в лаунчере — администратор сервера одобрит аккаунт. Несколько аккаунтов можно сохранять и переключать в один клик, а для одиночной игры достаточно указать ник.",
  },
  {
    id: "servers",
    question: "Что даёт сервер на основе Limacina?",
    answer:
      "Лаунчер сам получает с сервера версию Minecraft, сборку и моды, проверяет и синхронизирует файлы при каждом запуске — игроку нужно только войти в аккаунт и нажать «Войти».",
  },
];
