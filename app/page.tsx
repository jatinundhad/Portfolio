import Hero from "@/components/hero";
import KnownTechnologies from "@/components/known-technologies";
import AboutMe from "@/components/about-me";
import Projects from "@/components/projects";
import Service from "@/components/service";
import Features from "@/components/features";
import Testimonails from "@/components/testimonails";
import Contact from "@/components/contact";

export default function Home() {
  return (
    <main>
      <Hero />
      <KnownTechnologies />
      <Service />
      <Projects />
      <AboutMe />
      <Features />
      <Contact />
      <Testimonails />
    </main>
  );
}
