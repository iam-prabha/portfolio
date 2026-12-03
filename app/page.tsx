import { Hero } from "@/components/hero";
import { Contributions } from "@/components/contributions";
import { About } from "@/components/about";
import { Education } from "@/components/education";
import { Skills } from "@/components/skills";
import { Projects } from "@/components/projects";
import { Certifications } from "@/components/certifications";
import { Contact } from "@/components/contact";

export default function Home() {
  return (
    <>
      <Hero />
      <Projects />
      <About />
      <Skills />
      <Contributions />
      <div className="grid gap-12 md:grid-cols-2 md:gap-10">
        <Education />
        <Certifications />
      </div>
      <Contact />
    </>
  );
}
