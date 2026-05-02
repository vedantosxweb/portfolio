"use client";

import { useRef, useEffect } from "react";
import { motion, useInView } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { aboutText, aboutHighlights } from "@/data/portfolio";

gsap.registerPlugin(ScrollTrigger);

export default function AboutSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".about-stat",
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.15,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".about-stats",
            start: "top 80%",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="about" ref={sectionRef} className="relative py-32 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mb-16"
        >
          <span className="text-xs uppercase tracking-[0.3em] text-violet-400/80 mb-4 block">
            About Me
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-2">
            Who I{" "}
            <span className="bg-gradient-to-r from-violet-400 to-pink-400 bg-clip-text text-transparent">
              Am
            </span>
          </h2>
          <div className="w-16 h-[2px] bg-gradient-to-r from-violet-500 to-transparent mt-4" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <p className="text-lg text-white/50 leading-relaxed mb-8">
              {aboutText}
            </p>

            <div className="space-y-4">
              <p className="text-sm uppercase tracking-wider text-white/30 mb-3">
                Shipped
              </p>
              {aboutHighlights.map((item, i) => (
                <motion.div
                  key={item}
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.3 + i * 0.1 }}
                  className="flex items-center gap-3 group"
                >
                  <div className="w-2 h-2 rounded-full bg-gradient-to-r from-violet-400 to-pink-400 group-hover:scale-150 transition-transform duration-300" />
                  <span className="text-white/70 group-hover:text-white/90 transition-colors">
                    {item}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Stats card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="about-stats"
          >
            <div className="relative p-8 rounded-2xl bg-white/[0.02] border border-white/5 backdrop-blur-sm overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-violet-600/10 rounded-full blur-[60px]" />

              <div className="grid grid-cols-2 gap-6 relative z-10">
                {[
                  { value: "5+", label: "Production Systems" },
                  { value: "<300ms", label: "Avg Latency" },
                  { value: "10+", label: "Technologies" },
                  { value: "2024", label: "Since" },
                ].map((stat) => (
                  <div key={stat.label} className="about-stat text-center p-4">
                    <div className="text-3xl font-bold bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent mb-1">
                      {stat.value}
                    </div>
                    <div className="text-xs text-white/30 uppercase tracking-wider">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>

              {/* Code snippet decoration */}
              <div className="mt-8 p-4 rounded-lg bg-black/30 border border-white/5 font-mono text-xs">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-2 h-2 rounded-full bg-red-400/60" />
                  <div className="w-2 h-2 rounded-full bg-yellow-400/60" />
                  <div className="w-2 h-2 rounded-full bg-green-400/60" />
                </div>
                <div className="text-white/20">
                  <span className="text-violet-400/60">const</span>{" "}
                  <span className="text-cyan-400/60">vedant</span>{" "}
                  <span className="text-white/30">=</span>{" "}
                  <span className="text-white/20">{"{"}</span>
                  <br />
                  {"  "}
                  <span className="text-pink-400/50">stack</span>
                  <span className="text-white/20">:</span>{" "}
                  <span className="text-green-400/50">
                    &quot;TypeScript + AI&quot;
                  </span>
                  <span className="text-white/20">,</span>
                  <br />
                  {"  "}
                  <span className="text-pink-400/50">passion</span>
                  <span className="text-white/20">:</span>{" "}
                  <span className="text-green-400/50">
                    &quot;Building things&quot;
                  </span>
                  <br />
                  <span className="text-white/20">{"}"}</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
