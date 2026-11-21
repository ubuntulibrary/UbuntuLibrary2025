import { AboutLibrary } from "@/app/components/home/AboutLibrary";
import { CollectionGrid } from "@/app/components/home/CollectionGrid";
import { HomeCallToAction } from "@/app/components/home/HomeCallToAction";
import { HomeHero } from "@/app/components/home/HomeHero";
import { LearningJourney } from "@/app/components/home/LearningJourney";

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <CollectionGrid />
      <LearningJourney />
      <AboutLibrary />
      <HomeCallToAction />
    </>
  );
}
