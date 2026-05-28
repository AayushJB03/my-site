import FadeIn from "@/components/FadeIn";

const facts = [
  { label: "University", value: "VIT Pune" },
  { label: "Degree", value: "B.Tech IT" },
  { label: "CGPA", value: "8.50 / 10" },
  { label: "DSA Problems", value: "200+" },
  { label: "Focus", value: "AI + Backend" },
  { label: "Status", value: "Open to roles" },
];

export default function About() {
  return (
    <section id="about" className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <FadeIn>
          <p className="text-[#6366f1] text-xs tracking-[0.2em] uppercase mb-3 font-medium">
            About
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-[#f0f0f0] mb-12 tracking-tight">
            Who I am
          </h2>
        </FadeIn>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          <FadeIn delay={0.1}>
            <p className="text-[#a0a0a0] leading-relaxed text-base mb-5">
              I&apos;m a second-year B.Tech student in Information Technology at
              Vishwakarma Institute of Technology, Pune. I build full-stack
              applications with a strong focus on backend architecture, async
              systems, and AI integration.
            </p>
            <p className="text-[#a0a0a0] leading-relaxed text-base">
              I&apos;m drawn to the intersection of intelligent systems and clean
              engineering — whether that&apos;s wiring up an LLM pipeline,
              designing a scalable REST API, or solving a hard graph problem. I
              work independently, identify blockers early, and ship.
            </p>
          </FadeIn>

          <FadeIn delay={0.2}>
            <div className="grid grid-cols-2 gap-3">
              {facts.map((fact) => (
                <div
                  key={fact.label}
                  className="bg-[#111111] rounded-lg p-4 border border-[#2a2a2a] hover:border-[#6366f1]/40 transition-colors"
                >
                  <p className="text-[#6366f1] text-xs uppercase tracking-wider mb-1">
                    {fact.label}
                  </p>
                  <p className="text-[#f0f0f0] font-medium text-sm">{fact.value}</p>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
