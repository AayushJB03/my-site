import FadeIn from "@/components/FadeIn";
import { projects } from "@/data/portfolio";
import { ExternalLink } from "lucide-react";
import { GithubIcon } from "@/components/Icons";

export default function Projects() {
  return (
    <section id="projects" className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <FadeIn>
          <p className="text-[#6366f1] text-xs tracking-[0.2em] uppercase mb-3 font-medium">
            Work
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-[#f0f0f0] mb-12 tracking-tight">
            Projects
          </h2>
        </FadeIn>

        <div className="grid md:grid-cols-2 gap-5">
          {projects.map((project, i) => (
            <FadeIn key={project.name} delay={i * 0.1}>
              <div className="bg-[#111111] rounded-xl p-6 border border-[#2a2a2a] h-full flex flex-col hover:border-[#6366f1]/40 hover:-translate-y-1 transition-all duration-200">
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-[#f0f0f0] font-bold text-lg leading-tight">
                      {project.name}
                    </h3>
                    <p className="text-[#6366f1] text-sm mt-0.5">{project.subtitle}</p>
                  </div>
                  <div className="flex gap-2 shrink-0 ml-3 mt-0.5">
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#a0a0a0] hover:text-[#f0f0f0] transition-colors"
                        aria-label="GitHub repository"
                      >
                        <GithubIcon size={17} />
                      </a>
                    )}
                    {project.demo && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#a0a0a0] hover:text-[#f0f0f0] transition-colors"
                        aria-label="Live demo"
                      >
                        <ExternalLink size={17} />
                      </a>
                    )}
                  </div>
                </div>

                {/* Description */}
                <p className="text-[#a0a0a0] text-sm leading-relaxed mb-5 flex-1">
                  {project.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs bg-[#1a1a1a] text-[#6366f1] px-2.5 py-1 rounded-md border border-[#6366f1]/20 font-mono"
                    >
                      {tag}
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
