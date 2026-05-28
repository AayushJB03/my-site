import FadeIn from "@/components/FadeIn";
import { Mail } from "lucide-react";
import { GithubIcon, LinkedInIcon } from "@/components/Icons";

const links = [
  {
    icon: Mail,
    label: "Email",
    value: "aayushjb14@gmail.com",
    href: "mailto:aayushjb14@gmail.com",
  },
  {
    icon: GithubIcon,
    label: "GitHub",
    value: "github.com/AayushJB03",
    href: "https://github.com/AayushJB03",
  },
  {
    icon: LinkedInIcon,
    label: "LinkedIn",
    value: "linkedin.com/in/aayush-bhadbhade",
    href: "https://linkedin.com/in/aayush-bhadbhade",
  },
] as const;

export default function Contact() {
  return (
    <section id="contact" className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <FadeIn>
          <p className="text-[#6366f1] text-xs tracking-[0.2em] uppercase mb-3 font-medium">
            Contact
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-[#f0f0f0] mb-4 tracking-tight">
            Get in Touch
          </h2>
          <p className="text-[#a0a0a0] text-base mb-12 max-w-lg leading-relaxed">
            I&apos;m currently open to internship and entry-level opportunities.
            Feel free to reach out — I&apos;ll get back to you.
          </p>
        </FadeIn>

        <div className="grid sm:grid-cols-3 gap-4">
          {links.map(({ icon: Icon, label, value, href }, i) => (
            <FadeIn key={label} delay={i * 0.1}>
              <a
                href={href}
                target={href.startsWith("mailto") ? undefined : "_blank"}
                rel={href.startsWith("mailto") ? undefined : "noopener noreferrer"}
                className="bg-[#111111] rounded-xl p-6 border border-[#2a2a2a] flex flex-col gap-3 hover:border-[#6366f1]/60 hover:-translate-y-1 transition-all duration-200 group"
              >
                <div className="w-10 h-10 rounded-lg bg-[#6366f1]/10 border border-[#6366f1]/20 flex items-center justify-center group-hover:bg-[#6366f1]/20 transition-colors">
                  <Icon size={18} className="text-[#6366f1]" />
                </div>
                <div>
                  <p className="text-[#f0f0f0] font-semibold text-sm">{label}</p>
                  <p className="text-[#a0a0a0] text-xs mt-0.5 break-all">{value}</p>
                </div>
              </a>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
