import { getPortfolioData } from "@/lib/seed";
import Footer from "./components/footer";
import Hero from "./components/hero";
import Navbar from "./components/navbar";
import AboutSection from "./components/sections/AboutSection";
import PortfolioSection from "./components/sections/PortfolioSection";
import ProjectSliderSection from "./components/sections/ProjectSliderSection";
import SkillsSection from "./components/sections/SkillsSection";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const { profile, projects } = await getPortfolioData();

  return (
    <div className="min-h-screen flex flex-col bg-zinc-50 text-zinc-950 dark:bg-[#09090b] dark:text-zinc-100 gold:bg-[#060608] gold:text-amber-50 transition-colors duration-200">
      <Navbar brandName={profile.brandName} brandLogo={profile.brandLogo} />
      <main className="flex-1">
        <Hero profile={profile} />
        <PortfolioSection profile={profile} projects={projects} />
        <SkillsSection profile={profile} />
        <ProjectSliderSection profile={profile} projects={projects} />
        <AboutSection profile={profile} />
      </main>
      <Footer profile={profile} />
    </div>
  );
}
