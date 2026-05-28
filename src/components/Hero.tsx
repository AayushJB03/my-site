"use client";

import { motion } from "framer-motion";
import { Mail, ArrowDown } from "lucide-react";
import { GithubIcon, LinkedInIcon } from "@/components/Icons";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

const item = {
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
  },
};

export default function Hero() {
  return (
    <section
      id="hero"
      className="min-h-screen flex flex-col items-center justify-center px-6 relative overflow-hidden"
    >
      {/* Subtle background grid */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(#6366f1 1px, transparent 1px), linear-gradient(90deg, #6366f1 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          opacity: 0.025,
        }}
      />

      {/* Radial glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
        style={{
          width: "600px",
          height: "600px",
          background: "radial-gradient(circle, rgba(99,102,241,0.08) 0%, transparent 70%)",
        }}
      />

      <motion.div
        className="max-w-5xl w-full text-center relative"
        variants={container}
        initial="hidden"
        animate="show"
      >
        <motion.p
          variants={item}
          className="text-[#6366f1] text-xs tracking-[0.2em] uppercase mb-5 font-medium"
        >
          Software Engineer
        </motion.p>

        <motion.h1
          variants={item}
          className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-[#f0f0f0] tracking-tight leading-[1.05] mb-6"
        >
          Aayush
          <br />
          Bhadbhade
        </motion.h1>

        <motion.p
          variants={item}
          className="text-base md:text-lg text-[#a0a0a0] max-w-lg mx-auto mb-10 leading-relaxed"
        >
          Passionate about AI &amp; clean code. Building full-stack applications
          at the intersection of intelligent systems and great developer experience.
        </motion.p>

        <motion.div
          variants={item}
          className="flex flex-col sm:flex-row gap-3 justify-center mb-14"
        >
          <button
            onClick={() =>
              document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })
            }
            className="px-7 py-3 bg-[#6366f1] hover:bg-[#818cf8] text-white rounded-lg font-medium text-sm transition-colors cursor-pointer"
          >
            View Projects
          </button>
          <button
            onClick={() =>
              document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })
            }
            className="px-7 py-3 border border-[#2a2a2a] hover:border-[#6366f1] text-[#a0a0a0] hover:text-[#f0f0f0] rounded-lg font-medium text-sm transition-colors cursor-pointer"
          >
            Contact Me
          </button>
        </motion.div>

        <motion.div variants={item} className="flex items-center justify-center gap-6">
          <a
            href="mailto:aayushjb14@gmail.com"
            className="text-[#a0a0a0] hover:text-[#6366f1] transition-colors"
            aria-label="Email"
          >
            <Mail size={20} />
          </a>
          <a
            href="https://github.com/AayushJB03"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#a0a0a0] hover:text-[#6366f1] transition-colors"
            aria-label="GitHub"
          >
            <GithubIcon size={20} />
          </a>
          <a
            href="https://linkedin.com/in/aayush-bhadbhade"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#a0a0a0] hover:text-[#6366f1] transition-colors"
            aria-label="LinkedIn"
          >
            <LinkedInIcon size={20} />
          </a>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 text-[#2a2a2a]"
        animate={{ y: [0, 6, 0] }}
        transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
      >
        <ArrowDown size={20} />
      </motion.div>
    </section>
  );
}
