import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Education from "@/components/Education";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";
import Particles from "@/components/Particles"; // from previous work

export default function HomePage() {
  return (
     <main className="min-h-screen bg-cyberBg text-cyberText relative overflow-x-hidden">
      
      {/* Background Effects (from previous work) */}
      <Particles />

      <Navbar />
      <Hero />
      <Stats />
      <About />
      <Skills />
      <Experience />
      <Education />
      <Projects />
      <Contact />
    </main>
  );
}
