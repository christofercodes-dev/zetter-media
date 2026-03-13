// app/page.js
import Hero from "@/components/Hero";
import FeatureStatement from "@/components/FeatureStatement";
import BentoGrid from "@/components/BentoGrid";

export default function Home() {
  return (
    <>
      <Hero />
      <FeatureStatement />
      <BentoGrid />
    </>
  );
}