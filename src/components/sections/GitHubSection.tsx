"use client";

import { useRef, useState, useEffect } from "react";
import { motion, useInView } from "framer-motion";
import { fallbackRepos, GitHubRepo } from "@/data/portfolio";

const langColors: Record<string, string> = {
  TypeScript: "#3178c6",
  JavaScript: "#f1e05a",
  Python: "#3572A5",
  Java: "#b07219",
  HTML: "#e34c26",
  CSS: "#563d7c",
};

export default function GitHubSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });
  const [repos, setRepos] = useState<GitHubRepo[]>(fallbackRepos);

  useEffect(() => {
    async function fetchRepos() {
      try {
        const res = await fetch("https://api.github.com/users/vedantosxweb/repos?sort=updated&per_page=6");
        if (!res.ok) return;
        const data = await res.json();
        if (Array.isArray(data) && data.length > 0) {
          setRepos(data.map((r: Record<string, unknown>) => ({
            name: r.name as string,
            description: (r.description as string) || "No description",
            stars: (r.stargazers_count as number) || 0,
            language: (r.language as string) || "Unknown",
            url: (r.html_url as string) || `https://github.com/vedantosxweb/${r.name}`,
          })));
        }
      } catch {
        // use fallback
      }
    }
    fetchRepos();
  }, []);

  return (
    <section id="github" ref={sectionRef} className="relative py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8 }} className="mb-16">
          <span className="text-xs uppercase tracking-[0.3em] text-violet-400/80 mb-4 block">Open Source</span>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-2">GitHub <span className="bg-gradient-to-r from-violet-400 to-emerald-400 bg-clip-text text-transparent">Repos</span></h2>
          <div className="w-16 h-[2px] bg-gradient-to-r from-violet-500 to-transparent mt-4" />
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {repos.map((repo, i) => (
            <motion.a key={repo.name} href={repo.url} target="_blank" rel="noopener noreferrer" initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, delay: i * 0.08 }} className="group p-5 rounded-2xl bg-white/[0.02] border border-white/5 backdrop-blur-sm hover:border-white/10 hover:bg-white/[0.04] transition-all duration-500">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-2">
                  <svg className="w-4 h-4 text-white/30" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" /></svg>
                  <span className="text-sm font-medium text-white/80 group-hover:text-violet-400 transition-colors">{repo.name}</span>
                </div>
                {repo.stars > 0 && (
                  <div className="flex items-center gap-1 text-xs text-white/30">
                    <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" /></svg>
                    {repo.stars}
                  </div>
                )}
              </div>
              <p className="text-xs text-white/30 mb-3 line-clamp-2">{repo.description}</p>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full" style={{ backgroundColor: langColors[repo.language] || "#888" }} />
                <span className="text-[11px] text-white/30">{repo.language}</span>
              </div>
            </motion.a>
          ))}
        </div>

        <motion.div initial={{ opacity: 0 }} animate={isInView ? { opacity: 1 } : {}} transition={{ delay: 0.6 }} className="mt-8 text-center">
          <a href="https://github.com/vedantosxweb" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-white/10 text-sm text-white/50 hover:text-white hover:border-white/20 transition-all duration-300">
            View All Projects on GitHub
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
