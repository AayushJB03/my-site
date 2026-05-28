import FadeIn from "@/components/FadeIn";
import { skills } from "@/data/portfolio";

export default function Skills() {
  return (
    <section id="skills" className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <FadeIn>
          <p className="text-[#6366f1] text-xs tracking-[0.2em] uppercase mb-3 font-medium">
            Skills
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-[#f0f0f0] mb-12 tracking-tight">
            Tech Stack
          </h2>
        </FadeIn>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {skills.map((group, i) => (
            <FadeIn key={group.category} delay={i * 0.07}>
              <div className="bg-[#111111] rounded-xl p-5 border border-[#2a2a2a] h-full hover:border-[#6366f1]/40 transition-colors">
                <h3 className="text-[#f0f0f0] font-semibold text-sm mb-4">
                  {group.category}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="text-xs bg-[#1a1a1a] text-[#a0a0a0] px-2.5 py-1 rounded-md border border-[#2a2a2a] font-mono"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
