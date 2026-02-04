import { Navbar } from "@/components/landing/navbar";
import { HeroSection } from "@/components/landing/hero-section";
import { PhoneMockup } from "@/components/landing/phone-mockup";
import { SocialProof } from "@/components/landing/social-proof";

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <HeroSection />
      <PhoneMockup />
      <SocialProof />
    </main>
  );
}
