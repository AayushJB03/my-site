import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <div className="border-t border-[#1a1a1a]" />
        <About />
        <div className="border-t border-[#1a1a1a]" />
        <Skills />
        <div className="border-t border-[#1a1a1a]" />
        <Projects />
      </main>
    </>
  );
}
