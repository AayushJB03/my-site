import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";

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
      </main>
    </>
  );
}
