import type { OS } from "@/shared/lib";
import { SITE } from "@/shared/config";
import type { PlatformInfo } from "./types";

const RELEASE_BASE = `https://github.com/limacina/launcher/releases/latest/download`;

export const PLATFORMS: PlatformInfo[] = [
  {
    os: "windows",
    name: "Windows",
    requirement: "Windows 10 и новее · 64-бит",
    fileLabel: ".exe",
    size: "~78 МБ",
    downloadUrl: `${RELEASE_BASE}/Limacina-Setup-${SITE.version}.exe`,
    status: "available",
  },
  {
    os: "linux",
    name: "Linux",
    requirement: "AppImage · x86_64",
    fileLabel: ".AppImage",
    size: "~82 МБ",
    downloadUrl: `${RELEASE_BASE}/Limacina-${SITE.version}.AppImage`,
    status: "available",
  },
  {
    os: "macos",
    name: "macOS",
    requirement: "Apple Silicon и Intel",
    fileLabel: ".dmg",
    size: "скоро",
    downloadUrl: "#",
    status: "soon",
  },
];

export function getPlatform(os: OS): PlatformInfo | undefined {
  return PLATFORMS.find((platform) => platform.os === os);
}
