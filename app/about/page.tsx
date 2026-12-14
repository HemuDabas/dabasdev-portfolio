import { getPortfolioData } from "@/lib/seed";
import Footer from "../components/footer";
import Navbar from "../components/navbar";
import AboutSection from "../components/sections/AboutSection";

export const dynamic = "force-dynamic";

export default async function AboutPage() {
  const { profile } = await getPortfolioData();
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar brandName={profile.brandName} brandLogo={profile.brandLogo} />
      <main className="flex-1">
        <AboutSection profile={profile} />
      </main>
      <Footer profile={profile} />
    </div>
  );
}
