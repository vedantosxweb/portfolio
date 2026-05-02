"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { experience, education } from "@/data/portfolio";

export default function ExperienceSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <section id="experience" ref={sectionRef} className="relative py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8 }} className="mb-16">
          <span className="text-xs uppercase tracking-[0.3em] text-violet-400/80 mb-4 block">Journey</span>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-2">Experience & <span className="bg-gradient-to-r from-violet-400 to-pink-400 bg-clip-text text-transparent">Education</span></h2>
          <div className="w-16 h-[2px] bg-gradient-to-r from-violet-500 to-transparent mt-4" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Experience */}
          <motion.div initial={{ opacity: 0, x: -30 }} animate={isInView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.8, delay: 0.2 }}>
            <div className="relative p-8 rounded-2xl bg-white/[0.02] border border-white/5 backdrop-blur-sm overflow-hidden h-full">
              <div className="absolute top-0 right-0 w-40 h-40 bg-violet-600/10 rounded-full blur-[80px]" />
              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-600 to-purple-600 flex items-center justify-center text-lg">💼</div>
                  <div>
                    <h3 className="text-lg font-semibold text-white">{experience.role}</h3>
                    <p className="text-sm text-violet-400/80">{experience.period}</p>
                  </div>
                </div>
                <div className="space-y-3">
                  {experience.highlights.map((h, i) => (
                    <motion.div key={h} initial={{ opacity: 0, x: -15 }} animate={isInView ? { opacity: 1, x: 0 } : {}} transition={{ delay: 0.4 + i * 0.1 }} className="flex items-start gap-3">
                      <div className="w-1.5 h-1.5 rounded-full bg-violet-400 mt-2 shrink-0" />
                      <span className="text-white/50 text-sm">{h}</span>
                    </motion.div>
                  ))}
                </div>
                {/* Timeline decoration */}
                <div className="mt-8 pt-6 border-t border-white/5">
                  <div className="flex items-center gap-4">
                    <div className="flex-1 h-[2px] bg-gradient-to-r from-violet-500/50 to-transparent rounded" />
                    <span className="text-xs text-white/20 font-mono">ongoing</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Education */}
          <motion.div initial={{ opacity: 0, x: 30 }} animate={isInView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.8, delay: 0.3 }}>
            <div className="relative p-8 rounded-2xl bg-white/[0.02] border border-white/5 backdrop-blur-sm overflow-hidden h-full">
              <div className="absolute top-0 left-0 w-40 h-40 bg-cyan-600/10 rounded-full blur-[80px]" />
              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-lg">🎓</div>
                  <div>
                    <h3 className="text-lg font-semibold text-white">{education.degree}</h3>
                    <p className="text-sm text-cyan-400/80">Expected {education.year}</p>
                  </div>
                </div>
                <p className="text-white/50 text-sm mb-6">{education.institution}</p>
                {/* Visual element */}
                <div className="grid grid-cols-4 gap-2">
                  {["DS", "AI", "SE", "DB", "OS", "Net", "Web", "Sys"].map((s, i) => (
                    <motion.div key={s} initial={{ opacity: 0, scale: 0.5 }} animate={isInView ? { opacity: 1, scale: 1 } : {}} transition={{ delay: 0.5 + i * 0.05 }} className="p-2 text-center text-[10px] rounded-lg bg-cyan-500/5 border border-cyan-500/10 text-cyan-400/50 font-mono">{s}</motion.div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
