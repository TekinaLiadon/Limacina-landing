import type { ComponentType } from "react";

export type IconComponent = ComponentType<{ size?: number; className?: string }>;

export interface Capability {
  id: string;
  title: string;
  description: string;
  Icon: IconComponent;
  featured?: boolean;
}

export interface Stat {
  id: string;
  value: string;
  label: string;
}

export interface ShowcaseItem {
  id: string;
  title: string;
  subtitle: string;
  accent: string;
  Icon: IconComponent;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}
