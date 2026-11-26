import { Navbar } from "../components/Navbar";
import { HeroSection } from "../components/HeroSection";
import { AboutSection } from "../components/AboutSection";
import { SkillsSection } from "../components/SkillsSection";
import { ProjectSection } from "../components/ProjectSection";
import { ContactSection } from "../components/ContactSection";
import { Footer } from "../components/Footer";

export const Home = () => {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      {/* Editor-style grid backdrop, fading out toward the bottom */}
      <div
        aria-hidden="true"
        className="fixed inset-0 grid-bg pointer-events-none z-0 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_80%)]"
      />
      <Navbar />

      <main className="relative z-10">
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ProjectSection />
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
};
