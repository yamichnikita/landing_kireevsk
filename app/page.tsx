import { SmoothScrollProvider } from "@/components/providers/smooth-scroll-provider";
import { ActiveSection } from "@/sections/active-section";
import { BookingSection } from "@/sections/booking-section";
import { ComfortSection } from "@/sections/comfort-section";
import { FinalCtaSection } from "@/sections/final-cta-section";
import { HeroSection } from "@/sections/hero-section";
import { NatureSection } from "@/sections/nature-section";
import { ScenariosSection } from "@/sections/scenarios-section";

export default function Home() {
  return (
    <SmoothScrollProvider>
      <main className="overflow-x-hidden">
        <HeroSection />
        <NatureSection />
        <ComfortSection />
        <ActiveSection />
        <ScenariosSection />
        <BookingSection />
        <FinalCtaSection />
      </main>
    </SmoothScrollProvider>
  );
}
