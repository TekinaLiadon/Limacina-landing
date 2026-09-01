import { Button, IconDownload } from "@/shared/ui";
import { useDetectedPlatform } from "../lib/useDetectedPlatform";

interface DownloadButtonProps {
  size?: "md" | "lg";
  className?: string;
}

export function DownloadButton({ size = "lg", className }: DownloadButtonProps) {
  const { platform } = useDetectedPlatform();
  const canDirectDownload = platform && platform.status === "available";

  if (canDirectDownload) {
    return (
      <Button
        variant="primary"
        size={size}
        className={className}
        href={platform.downloadUrl}
        download
        leftIcon={<IconDownload size={18} />}
      >
        Скачать для {platform.name}
      </Button>
    );
  }

  return (
    <Button
      variant="primary"
      size={size}
      className={className}
      href="#download"
      leftIcon={<IconDownload size={18} />}
    >
      Скачать лаунчер
    </Button>
  );
}
