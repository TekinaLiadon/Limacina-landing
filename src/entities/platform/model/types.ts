import type { OS } from "@/shared/lib";

export type PlatformStatus = "available" | "soon";

export interface PlatformInfo {
  os: Exclude<OS, "unknown">;
  name: string;
  requirement: string;
  fileLabel: string;
  size: string;
  downloadUrl: string;
  status: PlatformStatus;
}
