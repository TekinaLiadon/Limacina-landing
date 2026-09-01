import { IconApple, IconLinux, IconWindows } from "@/shared/ui";
import type { PlatformInfo } from "../model/types";

export function PlatformIcon({
  os,
  size = 24,
}: {
  os: PlatformInfo["os"];
  size?: number;
}) {
  switch (os) {
    case "windows":
      return <IconWindows size={size} />;
    case "linux":
      return <IconLinux size={size} />;
    case "macos":
      return <IconApple size={size} />;
  }
}
