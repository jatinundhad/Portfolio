import Hero from "@/components/hero";
import KnownTechnologies from "@/components/known-technologies";
import AboutMe from "@/components/about-me";
import Projects from "@/components/projects";
import Service from "@/components/service";

export default function Home() {
  return (
    <main>
      <Hero />
      <KnownTechnologies/>
      <Service />
      <Projects />
      <AboutMe/>
    </main>
  );
}
