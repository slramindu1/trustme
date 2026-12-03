import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import TrustSearchSection from "@/components/TrustSearchSection";
import ScrollTrustMarquee from "@/components/ScrollTrustMarquee";
import CategoriesUnderWatch from "@/components/CategoriesUnderWatch";
import SafetyGuidesSection from "@/components/SafetyGuidesSection";
import AtmosphericFinale from "@/components/AtmosphericFinale";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A] overflow-x-clip">
      <Navbar />
      <main>
        <div className="relative overflow-x-clip bg-[#F8FAFC]">
          <HeroSection />
          <TrustSearchSection />
          <ScrollTrustMarquee />
          <CategoriesUnderWatch />
          <SafetyGuidesSection />
        </div>
        <AtmosphericFinale />
      </main>
    </div>
  );
}
