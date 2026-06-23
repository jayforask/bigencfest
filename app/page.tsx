import HeroSection from "@/components/sections/HeroSection";
import LineupSection from "@/components/sections/LineupSection";
import ProgramSection from "@/components/sections/ProgramSection";
import TicketsSection from "@/components/sections/TicketsSection";
import GallerySection from "@/components/sections/GallerySection";
import ContactSection from "@/components/sections/ContactSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <LineupSection />
      <ProgramSection />
      <TicketsSection />
      <GallerySection />
      <ContactSection />
    </>
  );
}
