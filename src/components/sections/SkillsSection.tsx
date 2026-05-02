"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { skillCategories } from "@/data/portfolio";

function SkillOrb({ category, index }: { category: (typeof skillCategories)[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div ref={ref} initial={{ opacity: 0, scale: 0.8, y: 30 }} animate={isInView ? { opacity: 1, scale: 1, y: 0 } : {}} transition={{ duration: 0.6, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }} className="group">
      <div className="relative p-6 rounded-2xl bg-white/[0.02] border border-white/5 backdrop-blur-sm hover:border-white/10 hover:bg-white/[0.04] transition-all duration-500 overflow-hidden">
        <div className="absolute top-0 left-0 w-32 h-32 rounded-full blur-[60px] opacity-0 group-hover:opacity-20 transition-opacity duration-700" style={{ backgroundColor: category.color }} />
        <div className="flex items-center gap-3 mb-4 relative z-10">
          <div className="w-3 h-3 rounded-full" style={{ backgroundColor: category.color }} />
          <h3 className="text-sm font-semibold text-white/80 uppercase tracking-wider">{category.name}</h3>
        </div>
        <div className="flex flex-wrap gap-2 relative z-10">
          {category.skills.map((skill, i) => (
            <motion.span key={skill} initial={{ opacity: 0, scale: 0.8 }} animate={isInView ? { opacity: 1, scale: 1 } : {}} transition={{ delay: index * 0.1 + i * 0.05 + 0.3 }} className="px-3 py-1.5 text-xs rounded-lg border transition-all duration-300 hover:scale-105 cursor-default" style={{ borderColor: `${category.color}20`, color: `${category.color}cc`, backgroundColor: `${category.color}08` }}>
              {skill}
            </motion.span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export default function SkillsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <section id="skills" ref={sectionRef} className="relative py-32 px-6">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-violet-600/5 rounded-full blur-[150px] pointer-events-none" />
      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8 }} className="mb-16">
          <span className="text-xs uppercase tracking-[0.3em] text-violet-400/80 mb-4 block">Expertise</span>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-2">Skills & <span className="bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent">Technologies</span></h2>
          <div className="w-16 h-[2px] bg-gradient-to-r from-violet-500 to-transparent mt-4" />
        </motion.div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {skillCategories.map((cat, i) => <SkillOrb key={cat.name} category={cat} index={i} />)}
        </div>
      </div>
    </section>
  );
}
