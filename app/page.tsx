import Approach from "@/components/sections/Approach";
import Calculator from "@/components/sections/Calculator";
import Contact from "@/components/sections/Contact";
import Hero from "@/components/sections/Hero";
import Markets from "@/components/sections/Markets";
import NexusAI from "@/components/sections/NexusAI";
import Services from "@/components/sections/Services";
import Work from "@/components/sections/Work";

export default function Home() {
  return (
    <>
      <Hero />
      <Services />
      <Work />
      <NexusAI />
      <Approach />
      <Markets />
      <Calculator />
      <Contact />
    </>
  );
}
