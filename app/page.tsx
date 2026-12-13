import {
  getAllArticles,
  getFeaturedArticles,
  getTrendingArticles,
} from "@/lib/articles";
import { HeroSection } from "@/components/hero/HeroSection";
import { InternetTalkingSection } from "@/components/editorial/InternetTalkingSection";
import { RabbitHoleSection } from "@/components/categories/RabbitHoleSection";
import { FeaturedStoriesSection } from "@/components/editorial/FeaturedStoriesSection";
import { ThinksAgainSection } from "@/components/editorial/ThinksAgainSection";
import { SocialUniverseSection } from "@/components/editorial/SocialUniverseSection";

export default function HomePage() {
  const allArticles = getAllArticles();
  const trendingArticles = getTrendingArticles();
  const featuredArticles = getFeaturedArticles();

  return (
    <>
      <HeroSection />
      <InternetTalkingSection articles={trendingArticles} />
      <RabbitHoleSection articles={allArticles} />
      <FeaturedStoriesSection articles={featuredArticles} />
      <ThinksAgainSection />
      <SocialUniverseSection />
    </>
  );
}
