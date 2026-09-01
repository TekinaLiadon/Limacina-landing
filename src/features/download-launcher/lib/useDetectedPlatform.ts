import { useEffect, useState } from "react";
import { detectOS, type OS } from "@/shared/lib";
import { getPlatform, type PlatformInfo } from "@/entities/platform";

interface DetectedPlatform {
  os: OS;
  platform: PlatformInfo | undefined;
}

export function useDetectedPlatform(): DetectedPlatform {
  const [os, setOs] = useState<OS>("unknown");

  useEffect(() => {
    setOs(detectOS());
  }, []);

  return { os, platform: getPlatform(os) };
}
