import Hero from "@/components/hero";
import KnownTechnologies from "@/components/known-technologies";
import Service from "@/components/service";
import Features from "@/components/features";

export default function Home() {
  return (
    <main>
      <Hero />
      <KnownTechnologies />
      <Service />
      <Features />
    </main>
  );
}
