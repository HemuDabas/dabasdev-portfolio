import { getPortfolioData } from "@/lib/seed";
import Footer from "../components/footer";
import Navbar from "../components/navbar";
import SkillsSection from "../components/sections/SkillsSection";

export const dynamic = "force-dynamic";

export default async function SkillsPage() {
  const { profile } = await getPortfolioData();
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar brandName={profile.brandName} brandLogo={profile.brandLogo} />
      <main className="flex-1">
        <SkillsSection profile={profile} />
      </main>
      <Footer profile={profile} />
    </div>
  );
}
