import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement> & { size?: number };

function Base({ size = 24, children, ...props }: IconProps & { children: React.ReactNode }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      {children}
    </svg>
  );
}

export function LogoMark({ size = 28, ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M12 12a2 2 0 1 1 2 2 3.5 3.5 0 0 1-3.5-3.5 5 5 0 0 1 5-5 6.5 6.5 0 0 1 6.5 6.5c0 4.5-3.8 7.5-8.5 7.5A9.5 9.5 0 0 1 3.5 10.5" />
    </svg>
  );
}

export function IconWindows({ size = 24, ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M3 5.4 10.4 4.3v6.9H3zM11.3 4.15 21 2.75v8.45h-9.7zM3 12.8h7.4v6.9L3 18.6zM11.3 12.8H21v8.45l-9.7-1.4z" />
    </svg>
  );
}

export function IconLinux({ size = 24, ...props }: IconProps) {
  return (
    <Base size={size} {...props}>
      <path d="M9 4.5c-1 1-1.2 3-1 4.6.2 1.3-.4 2.2-1.2 3.4C5.8 14 5 15.2 5 16.6c0 1.2 1 1.6 2 2 .8.3 1.2 1 1.4 1.6" />
      <path d="M15 4.5c1 1 1.2 3 1 4.6-.2 1.3.4 2.2 1.2 3.4 1 1.5 1.8 2.7 1.8 4.1 0 1.2-1 1.6-2 2-.8.3-1.2 1-1.4 1.6" />
      <path d="M9 4.5C9 3 10 2 12 2s3 1 3 2.5" />
      <path d="M9.5 9c.4.5 1.2.9 2.5.9s2.1-.4 2.5-.9" />
      <circle cx="10.3" cy="7" r=".6" fill="currentColor" />
      <circle cx="13.7" cy="7" r=".6" fill="currentColor" />
      <path d="M8.4 20.2c-1.4.3-3 .2-3.4-.6-.3-.8.5-1.6.5-1.6M15.6 20.2c1.4.3 3 .2 3.4-.6.3-.8-.5-1.6-.5-1.6" />
    </Base>
  );
}

export function IconApple({ size = 24, ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M16.3 12.6c0-2.3 1.9-3.4 2-3.5-1.1-1.6-2.8-1.8-3.4-1.8-1.4-.1-2.8.9-3.5.9s-1.8-.8-3-.8c-1.5 0-3 .9-3.8 2.3-1.6 2.8-.4 7 1.2 9.3.8 1.1 1.7 2.4 2.9 2.3 1.2 0 1.6-.7 3-.7s1.8.7 3 .7c1.2 0 2-1.1 2.8-2.2.9-1.3 1.2-2.5 1.3-2.6-.1 0-2.5-1-2.5-3.8z" />
      <path d="M14.1 5.4c.6-.8 1-1.9.9-3-1 0-2.1.7-2.8 1.5-.6.7-1.1 1.8-1 2.8 1.1.1 2.2-.6 2.9-1.3z" />
    </svg>
  );
}

export function IconSun({ size = 24, ...props }: IconProps) {
  return (
    <Base size={size} {...props}>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
    </Base>
  );
}

export function IconMoon({ size = 24, ...props }: IconProps) {
  return (
    <Base size={size} {...props}>
      <path d="M20 14.5A8 8 0 0 1 9.5 4a7 7 0 0 0-2 .3A8 8 0 1 0 20 14.5z" />
    </Base>
  );
}

export function IconGithub({ size = 24, ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M12 2C6.48 2 2 6.58 2 12.25c0 4.53 2.87 8.37 6.84 9.73.5.1.68-.22.68-.49 0-.24-.01-.87-.01-1.71-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.49-1.11-1.49-.91-.64.07-.62.07-.62 1 .07 1.53 1.06 1.53 1.06.89 1.56 2.34 1.11 2.91.85.09-.66.35-1.11.63-1.36-2.22-.26-4.55-1.14-4.55-5.07 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.31.1-2.73 0 0 .84-.28 2.75 1.05a9.3 9.3 0 0 1 5 0c1.91-1.33 2.75-1.05 2.75-1.05.55 1.42.2 2.47.1 2.73.64.72 1.03 1.63 1.03 2.75 0 3.94-2.34 4.81-4.57 5.06.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.82 0 .27.18.6.69.49A10.26 10.26 0 0 0 22 12.25C22 6.58 17.52 2 12 2z" />
    </svg>
  );
}

export function IconDiscord({ size = 24, ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M19.3 5.3A16.9 16.9 0 0 0 15.1 4l-.2.4a12.6 12.6 0 0 1 3.7 1.2 12.5 12.5 0 0 0-11.2 0A12.6 12.6 0 0 1 11.1 4.4L10.9 4A16.9 16.9 0 0 0 6.7 5.3C3.7 9.7 2.9 14 3.3 18.2A17 17 0 0 0 8.4 20l.6-1.4c-.8-.3-1.5-.6-2.2-1 .2-.1.4-.3.5-.4a12 12 0 0 0 10.3 0c.2.2.4.3.5.4-.7.4-1.4.7-2.2 1L16.6 20a17 17 0 0 0 5.1-1.8c.5-4.9-.8-9.1-2.4-12.9zM9.5 15.4c-1 0-1.8-.9-1.8-2s.8-2 1.8-2 1.8.9 1.8 2-.8 2-1.8 2zm5 0c-1 0-1.8-.9-1.8-2s.8-2 1.8-2 1.8.9 1.8 2-.8 2-1.8 2z" />
    </svg>
  );
}

export function IconDownload({ size = 24, ...props }: IconProps) {
  return (
    <Base size={size} {...props}>
      <path d="M12 3v12M7 10l5 5 5-5M4 21h16" />
    </Base>
  );
}

export function IconArrowRight({ size = 24, ...props }: IconProps) {
  return (
    <Base size={size} {...props}>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </Base>
  );
}

export function IconMenu({ size = 24, ...props }: IconProps) {
  return (
    <Base size={size} {...props}>
      <path d="M3 6h18M3 12h18M3 18h18" />
    </Base>
  );
}

export function IconClose({ size = 24, ...props }: IconProps) {
  return (
    <Base size={size} {...props}>
      <path d="M6 6l12 12M18 6 6 18" />
    </Base>
  );
}

export function IconCheck({ size = 24, ...props }: IconProps) {
  return (
    <Base size={size} {...props}>
      <path d="M20 6 9 17l-5-5" />
    </Base>
  );
}

export function IconChevronDown({ size = 24, ...props }: IconProps) {
  return (
    <Base size={size} {...props}>
      <path d="m6 9 6 6 6-6" />
    </Base>
  );
}

export function IconSettings({ size = 24, ...props }: IconProps) {
  return (
    <Base size={size} {...props}>
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.7 1.7 0 0 0 .34 1.87l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.7 1.7 0 0 0-1.87-.34 1.7 1.7 0 0 0-1.03 1.56V21a2 2 0 1 1-4 0v-.09A1.7 1.7 0 0 0 9 19.4a1.7 1.7 0 0 0-1.87.34l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.7 1.7 0 0 0 .34-1.87 1.7 1.7 0 0 0-1.56-1.03H3a2 2 0 1 1 0-4h.09A1.7 1.7 0 0 0 4.6 9a1.7 1.7 0 0 0-.34-1.87l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.7 1.7 0 0 0 1.87.34H9a1.7 1.7 0 0 0 1.03-1.56V3a2 2 0 1 1 4 0v.09c0 .68.4 1.3 1.03 1.56a1.7 1.7 0 0 0 1.87-.34l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.7 1.7 0 0 0-.34 1.87V9c.26.63.88 1.03 1.56 1.03H21a2 2 0 1 1 0 4h-.09c-.68 0-1.3.4-1.56 1.03z" />
    </Base>
  );
}

export function IconTerminal({ size = 24, ...props }: IconProps) {
  return (
    <Base size={size} {...props}>
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <path d="m7 9 3 3-3 3M13 15h4" />
    </Base>
  );
}

export function IconPalette({ size = 24, ...props }: IconProps) {
  return (
    <Base size={size} {...props}>
      <path d="M12 3a9 9 0 0 0 0 18c1.4 0 2-1 2-1.8 0-.5-.3-.9-.6-1.3-.3-.4-.6-.8-.6-1.3 0-.9.7-1.6 1.6-1.6H16a5 5 0 0 0 5-5c0-3.9-4-7-9-7z" />
      <circle cx="7.5" cy="12" r="1" fill="currentColor" />
      <circle cx="9.5" cy="8" r="1" fill="currentColor" />
      <circle cx="14" cy="7.5" r="1" fill="currentColor" />
      <circle cx="17" cy="10.5" r="1" fill="currentColor" />
    </Base>
  );
}

export function IconUserSkin({ size = 24, ...props }: IconProps) {
  return (
    <Base size={size} {...props}>
      <circle cx="12" cy="8" r="3.5" />
      <path d="M5 20a7 7 0 0 1 14 0" />
    </Base>
  );
}

export function IconCube({ size = 24, ...props }: IconProps) {
  return (
    <Base size={size} {...props}>
      <path d="M12 2.8 20 7v10l-8 4.2L4 17V7z" />
      <path d="M4 7l8 4.2L20 7M12 11.2V21.2" />
    </Base>
  );
}

export function IconServer({ size = 24, ...props }: IconProps) {
  return (
    <Base size={size} {...props}>
      <rect x="3.5" y="4" width="17" height="7" rx="2" />
      <rect x="3.5" y="13" width="17" height="7" rx="2" />
      <path d="M7 7.5h.01M7 16.5h.01" />
    </Base>
  );
}

export function IconPuzzle({ size = 24, ...props }: IconProps) {
  return (
    <Base size={size} {...props}>
      <path d="M9 4.5a1.5 1.5 0 0 1 3 0V6h2.5A1.5 1.5 0 0 1 16 7.5V10h1.5a1.5 1.5 0 0 1 0 3H16v3.5a1.5 1.5 0 0 1-1.5 1.5H12v-1.5a1.5 1.5 0 0 0-3 0V19H6.5A1.5 1.5 0 0 1 5 17.5V14H6.5a1.5 1.5 0 0 0 0-3H5V7.5A1.5 1.5 0 0 1 6.5 6H9z" />
    </Base>
  );
}

export function IconBolt({ size = 24, ...props }: IconProps) {
  return (
    <Base size={size} {...props}>
      <path d="M13 2 4 14h7l-1 8 9-12h-7z" />
    </Base>
  );
}
