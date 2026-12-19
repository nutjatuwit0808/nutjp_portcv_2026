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
import { ParallaxBackdrop } from "@/components/fx/ParallaxBackdrop";
import { ScrollBuddy } from "@/components/fx/ScrollBuddy";

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-x-clip">
      <ParallaxBackdrop />
      <ScrollBuddy />
      <FloatingSidebar />
      <MobileNav />
      <main className="lg:pl-36 lg:pr-16 2xl:pl-0 2xl:pr-0">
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
