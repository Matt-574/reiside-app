import AiRecommendations from "@/components/landing/ai-recommendations";
import AssetTypes from "@/components/landing/asset-types";
import Commitment from "@/components/landing/commitment";
import Hero from "@/components/landing/hero";
import HowItWorks from "@/components/landing/how-it-works";
import IntroText from "@/components/landing/intro-text";
import Properties from "@/components/landing/properties";
import SelectorBar from "@/components/landing/selector-bar";
import Footer from "@/components/layout/footer";
import Header from "@/components/layout/header";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="flex-grow">
        <Hero />
        <div className="relative z-10">
          <SelectorBar />
          <IntroText />
        </div>
        <HowItWorks />
        <Properties />
        <AiRecommendations />
        <AssetTypes />
        <Commitment />
      </main>
      <Footer />
    </div>
  );
}
