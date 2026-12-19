import { FloatingSidebar } from "@/components/FloatingSidebar";
import { MobileNav } from "@/components/MobileNav";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { TechnicalArsenal } from "@/components/TechnicalArsenal";
import { CaseStudiesShowcase } from "@/components/CaseStudiesShowcase";
import { FeaturedProjects } from "@/components/FeaturedProjects";
import { ExperienceTimeline } from "@/components/ExperienceTimeline";
import { Credentials } from "@/components/Credentials";
import { Contact } from "@/components/Contact";
import { MapBackground } from "@/components/map/MapBackground";
import { MapHUD } from "@/components/map/MapHUD";
import { MapProgressDriver } from "@/components/map/MapProgressDriver";

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-x-clip">
      <MapBackground />
      <MapProgressDriver />
      <MapHUD />
      <FloatingSidebar />
      <MobileNav />
      <main className="relative">
        <Hero />
        <About />
        <TechnicalArsenal />
        <CaseStudiesShowcase />
        <FeaturedProjects />
        <ExperienceTimeline />
        <Credentials />
        <Contact />
      </main>
    </div>
  );
}
