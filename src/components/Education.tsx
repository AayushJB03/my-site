import FadeIn from "@/components/FadeIn";
import { education, extras } from "@/data/portfolio";
import { GraduationCap, Code2, BookOpen, Globe } from "lucide-react";

const extraIcons = [Code2, BookOpen, Globe] as const;

export default function Education() {
  return (
    <section id="education" className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <FadeIn>
          <p className="text-[#6366f1] text-xs tracking-[0.2em] uppercase mb-3 font-medium">
            Background
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-[#f0f0f0] mb-12 tracking-tight">
            Education
          </h2>
        </FadeIn>

        {/* Education cards */}
        {education.map((edu, i) => (
          <FadeIn key={edu.institution} delay={i * 0.1}>
            <div className="bg-[#111111] rounded-xl p-6 border border-[#2a2a2a] mb-5 flex gap-5 items-start hover:border-[#6366f1]/40 transition-colors">
              <div className="shrink-0 mt-0.5">
                <div className="w-10 h-10 rounded-lg bg-[#6366f1]/10 border border-[#6366f1]/20 flex items-center justify-center">
                  <GraduationCap size={18} className="text-[#6366f1]" />
                </div>
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1">
                  <div>
                    <h3 className="text-[#f0f0f0] font-bold text-base">
                      {edu.institution}
                    </h3>
                    <p className="text-[#a0a0a0] text-sm mt-0.5">{edu.degree}</p>
                  </div>
                  <div className="sm:text-right shrink-0">
                    <p className="text-[#6366f1] text-sm font-semibold">{edu.grade}</p>
                    <p className="text-[#a0a0a0] text-xs mt-0.5">{edu.period}</p>
                  </div>
                </div>
                <p className="text-[#a0a0a0] text-xs mt-2">{edu.location}</p>
              </div>
            </div>
          </FadeIn>
        ))}

        {/* Extras */}
        <FadeIn delay={0.2}>
          <h3 className="text-[#f0f0f0] font-semibold text-lg mb-5 mt-10">Extras</h3>
          <div className="grid sm:grid-cols-3 gap-4">
            {extras.map((extra, i) => {
              const Icon = extraIcons[i];
              return (
                <div
                  key={i}
                  className="bg-[#111111] rounded-xl p-5 border border-[#2a2a2a] flex gap-4 items-start hover:border-[#6366f1]/40 transition-colors"
                >
                  <div className="shrink-0">
                    <div className="w-8 h-8 rounded-lg bg-[#6366f1]/10 border border-[#6366f1]/20 flex items-center justify-center">
                      <Icon size={15} className="text-[#6366f1]" />
                    </div>
                  </div>
                  <p className="text-[#a0a0a0] text-sm leading-relaxed">{extra}</p>
                </div>
              );
            })}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
