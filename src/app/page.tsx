import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Education from "@/components/Education";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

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
        <div className="border-t border-[#1a1a1a]" />
        <Education />
        <div className="border-t border-[#1a1a1a]" />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
