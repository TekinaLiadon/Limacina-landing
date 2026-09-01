import { Section } from "@/shared/ui";
import { Hero } from "@/widgets/hero";
import { Stats } from "@/widgets/stats";
import { Features } from "@/widgets/features";
import { Showcase } from "@/widgets/showcase";
import { Download } from "@/widgets/download";
import { Faq } from "@/widgets/faq";
import { CtaBand } from "@/widgets/cta";

export function HomePage() {
  return (
    <>
      <Hero />
      <Section compact>
        <Stats />
      </Section>
      <Features />
      <Showcase />
      <Download />
      <Faq />
      <Section compact>
        <CtaBand />
      </Section>
    </>
  );
}
