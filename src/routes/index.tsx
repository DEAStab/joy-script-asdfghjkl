import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/saas/Nav";
import { Hero } from "@/components/saas/Hero";
import { TrustedMetrics } from "@/components/saas/TrustedMetrics";
import { Modules } from "@/components/saas/Modules";
import { HowItWorks } from "@/components/saas/HowItWorks";
import { Transparency } from "@/components/saas/Transparency";
import { ClosingCta } from "@/components/saas/ClosingCta";
import { Footer } from "@/components/saas/Footer";
import { useReveal } from "@/components/saas/useReveal";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "PreCog — Blockchain intelligence by 00bit" },
      {
        name: "description",
        content:
          "PreCog is the blockchain intelligence platform by 00bit. ATLAS, TANGO, and PEDIGRID score wallet risk with named evidence. No black boxes.",
      },
      { property: "og:title", content: "PreCog — Blockchain intelligence by 00bit" },
      {
        property: "og:description",
        content: "See it before it happens. Multi-chain risk scoring with auditable evidence.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  useReveal();

  return (
    <main id="top" className="bg-base text-ink relative">
      <Nav />
      <Hero />
      <TrustedMetrics />
      <Modules />
      <HowItWorks />
      <Transparency />
      <ClosingCta />
      <Footer />
    </main>
  );
}
