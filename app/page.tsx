import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { ParticlesBackground } from "@/components/particles-background";
import { HeroSection } from "@/components/sections/hero-section";
import { AboutSection } from "@/components/sections/about-section";
import { StackSection } from "@/components/sections/stack-section";
import { ProjectsSection } from "@/components/sections/projects-section";
import { DifferentialsSection } from "@/components/sections/differentials-section";
import { ContactSection } from "@/components/sections/contact-section";

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden">
      <ParticlesBackground />
      <Header />
      <HeroSection />
      <AboutSection />
      <StackSection />
      <ProjectsSection />
      <DifferentialsSection />
      <ContactSection />
      <Footer />
    </main>
  );
}
