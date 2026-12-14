import { getPortfolioData } from "@/lib/seed";
import Footer from "../components/footer";
import Navbar from "../components/navbar";
import PortfolioSection from "../components/sections/PortfolioSection";

export const dynamic = "force-dynamic";

export default async function PortfolioPage() {
  const { profile, projects } = await getPortfolioData();
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar brandName={profile.brandName} brandLogo={profile.brandLogo} />
      <main className="flex-1">
        <PortfolioSection profile={profile} projects={projects} />
      </main>
      <Footer profile={profile} />
    </div>
  );
}
