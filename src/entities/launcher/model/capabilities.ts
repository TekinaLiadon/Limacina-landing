import {
  IconBolt,
  IconCube,
  IconPalette,
  IconPuzzle,
  IconServer,
  IconUserSkin,
} from "@/shared/ui";
import type { Capability } from "./types";

export const CAPABILITIES: Capability[] = [
  {
    id: "servers",
    title: "Серверы Limacina",
    description:
      "Введите адрес сервера — версия Minecraft, сборка и моды загрузятся автоматически. Файлы синхронизируются при каждом запуске, ничего настраивать вручную не нужно.",
    Icon: IconServer,
    featured: true,
  },
  {
    id: "skins",
    title: "Скины и 3D-модели",
    description:
      "Загрузка скинов и моделей Custom Player Models прямо в лаунчере, с 3D-просмотром: вращение, зум и управление слоями модели.",
    Icon: IconCube,
    featured: true,
  },
  {
    id: "accounts",
    title: "Мультиаккаунт",
    description:
      "Несколько аккаунтов с сохранённым входом — переключение в один клик. Для одиночной игры достаточно указать ник.",
    Icon: IconUserSkin,
  },
  {
    id: "loaders",
    title: "Загрузчики модов",
    description:
      "Vanilla, Fabric, Forge и NeoForge с выбором версии. Поддерживаются версии Minecraft от 1.13, включая снапшоты.",
    Icon: IconPuzzle,
  },
  {
    id: "java",
    title: "Java установится сама",
    description:
      "Лаунчер подберёт нужную версию Java под вашу версию Minecraft и скачает один из 13 дистрибутивов: Temurin, Zulu, GraalVM и другие.",
    Icon: IconBolt,
  },
  {
    id: "tuning",
    title: "Тонкая настройка запуска",
    description:
      "JVM-аргументы, выделение памяти, путь к Java — и живой пошаговый прогресс запуска от проверки Java до открытия окна игры.",
    Icon: IconPalette,
  },
];
