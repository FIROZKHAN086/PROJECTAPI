"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutGrid,
  Database,
  Globe,
  Sparkles,
  CheckCircle2,
  Copy,
  Check,
  Server,
  Monitor
} from "@/src/Components/DynamicIcons";
import { ScrollReveal, GlowCard } from "@/src/lib/animations";
import { Button } from "@/components/ui/button";

const frameworks = [
  "Next.js",
  "React",
  "Astro",
  "Vue",
  "Svelte",
  "Nuxt",
  "Remix",
  "Vite",
  "TailwindCSS",
  "Static HTML",
];

type WorkflowTab = "dashboard" | "api" | "portfolio";

export default function FeaturesPage() {
  const [activeTab, setActiveTab] = useState<WorkflowTab>("dashboard");
  const [copiedSnippet, setCopiedSnippet] = useState(false);
  const [sampleProjects, setSampleProjects] = useState([
    { id: 1, title: "AI Canvas Builder", category: "SaaS / WebGL" , status: "Published" },
    { id: 2, title: "Fintech Mobile Core", category: "Mobile / iOS" , status: "Draft" },
    { id: 3, title: "E-Commerce Edge Store", category: "Fullstack" , status: "Published" },
  ]);

  const toggleProjectStatus = (id: number) => {
    setSampleProjects((prev) =>
      prev.map((p) => (p.id === id ? { ...p, status: p.status === "Published" ? "Draft" : "Published" } : p))
    );
  };

  const handleCopyApi = () => {
    navigator.clipboard.writeText("https://projectapi.firozkhan.site/api/project/public");
    setCopiedSnippet(true);
    setTimeout(() => setCopiedSnippet(false), 2000);
  };

  return (
    <section
      id="workflow-features"
      className="relative overflow-hidden bg-[#11120D] text-[#FFFBF4] font-sans antialiased py-28 sm:py-36 border-t border-[#FFFBF4]/10"
    >
      {/* Background Glow & Editorial Grids */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[70vw] h-[70vw] max-w-[1000px] max-h-[1000px] rounded-full blur-[180px] opacity-10 bg-[radial-gradient(circle,#4ADE80_0%,transparent_70%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:5rem_5rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)]" />
      </div>

      <main className="max-w-[1200px] mx-auto px-6 relative z-10">

        {/* Framework Marquee Bar */}
        <div className="flex flex-col items-center gap-6 pb-20">
          <ScrollReveal direction="up" delay={0}>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#FFFBF4]/15 bg-white/3 px-4 py-1.5 text-xs text-[#FFFBF4]/80 backdrop-blur-md">
              <Sparkles className="h-3.5 w-3.5 text-[#4ADE80]" />
              <span className="tracking-widest uppercase text-[11px] font-mono">
                CONSUME WITH ANY FRONTEND TECHNOLOGY
              </span>
            </div>
          </ScrollReveal>

          <ScrollReveal direction="up" delay={0.1}>
            <div className="flex flex-wrap items-center justify-center gap-3 max-w-4xl">
              {frameworks.map((fw) => (
                <span
                  key={fw}
                  className="group inline-flex items-center gap-2 rounded-xl border border-[#FFFBF4]/10 bg-[#161712]/70 px-4 py-2 text-xs sm:text-sm font-medium text-[#FFFBF4]/80 transition-all duration-300 hover:border-[#4ADE80]/40 hover:bg-[#161712] hover:text-[#FFFBF4] shadow-sm"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#4ADE80]/60 group-hover:bg-[#4ADE80] transition-colors" />
                  {fw}
                </span>
              ))}
            </div>
          </ScrollReveal>
        </div>

        {/* Section Header */}
        <div className="flex flex-col items-center gap-6 text-center pb-20">
          <ScrollReveal direction="up" delay={0}>
            <div className="flex items-center justify-center gap-3">
              <span className="h-px w-10 bg-[#FFFBF4]/30" />
              <span className="text-xs font-mono tracking-[0.25em] uppercase text-[#4ADE80]">
                THE ACTUAL PRODUCT WORKFLOW
              </span>
              <span className="h-px w-10 bg-[#FFFBF4]/30" />
            </div>
          </ScrollReveal>

          <ScrollReveal direction="up" delay={0.1}>
            <h2
              className="max-w-3xl text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.08] text-[#FFFBF4]"
              style={{ fontFamily: "var(--font-unbounded), sans-serif" }}
            >
              Centralized Dashboard.
              <br />
              <span className="text-[#4ADE80]">Live REST API.</span> Your Portfolio.
            </h2>
          </ScrollReveal>

          <ScrollReveal direction="up" delay={0.2}>
            <p className="max-w-2xl text-base sm:text-lg leading-relaxed text-[#FFFBF4]/70">
              ProjectAPI is <strong className="text-[#FFFBF4] font-semibold">not an npm package or SDK</strong>. It is a powerful cloud project management workspace and REST API backend designed to keep your personal or client portfolios always up-to-date without touching code.
            </p>
          </ScrollReveal>
        </div>

        {/* Interactive Workflow Visualizer Tabs */}
        <ScrollReveal direction="up" delay={0.3} className="pb-24">
          <div className="rounded-3xl border border-white/15 bg-[#141510]/90 p-6 sm:p-10 backdrop-blur-2xl shadow-[0_30px_100px_rgba(0,0,0,0.8)]">

            {/* Workflow Step Navigation */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-10">
              <button
                type="button"
                onClick={() => setActiveTab("dashboard")}
                className={`flex items-center gap-4 p-4 rounded-2xl border transition-all cursor-pointer text-left ${
                  activeTab === "dashboard"
                    ? "border-[#4ADE80]/50 bg-[#4ADE80]/10 shadow-[0_0_30px_rgba(74,222,128,0.15)]"
                    : "border-white/10 bg-black/40 hover:border-white/20 text-[#FFFBF4]/60"
                }`}
              >
                <div className={`grid h-12 w-12 place-items-center rounded-xl border ${activeTab === "dashboard" ? "border-[#4ADE80]/40 bg-[#4ADE80]/20 text-[#4ADE80]" : "border-white/10 bg-white/5 text-white/50"}`}>
                  <LayoutGrid className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-[10px] font-mono tracking-widest text-[#4ADE80]">STEP 01</p>
                  <h4 className="text-sm font-bold text-white">ProjectAPI Dashboard</h4>
                </div>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab("api")}
                className={`flex items-center gap-4 p-4 rounded-2xl border transition-all cursor-pointer text-left ${
                  activeTab === "api"
                    ? "border-[#38BDF8]/50 bg-[#38BDF8]/10 shadow-[0_0_30px_rgba(56,189,248,0.15)]"
                    : "border-white/10 bg-black/40 hover:border-white/20 text-[#FFFBF4]/60"
                }`}
              >
                <div className={`grid h-12 w-12 place-items-center rounded-xl border ${activeTab === "api" ? "border-[#38BDF8]/40 bg-[#38BDF8]/20 text-[#38BDF8]" : "border-white/10 bg-white/5 text-white/50"}`}>
                  <Server className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-[10px] font-mono tracking-widest text-[#38BDF8]">STEP 02</p>
                  <h4 className="text-sm font-bold text-white">Structured REST Endpoint</h4>
                </div>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab("portfolio")}
                className={`flex items-center gap-4 p-4 rounded-2xl border transition-all cursor-pointer text-left ${
                  activeTab === "portfolio"
                    ? "border-[#A855F7]/50 bg-[#A855F7]/10 shadow-[0_0_30px_rgba(168,85,247,0.15)]"
                    : "border-white/10 bg-black/40 hover:border-white/20 text-[#FFFBF4]/60"
                }`}
              >
                <div className={`grid h-12 w-12 place-items-center rounded-xl border ${activeTab === "portfolio" ? "border-[#A855F7]/40 bg-[#A855F7]/20 text-[#A855F7]" : "border-white/10 bg-white/5 text-white/50"}`}>
                  <Monitor className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-[10px] font-mono tracking-widest text-[#A855F7]">STEP 03</p>
                  <h4 className="text-sm font-bold text-white">Your Connected Portfolio</h4>
                </div>
              </button>
            </div>

            {/* Workflow Interactive Content Area */}
            <div className="rounded-2xl border border-white/15 bg-black/70 p-6 sm:p-8 min-h-[340px] flex flex-col justify-between relative overflow-hidden">
              <AnimatePresence mode="wait">
                {activeTab === "dashboard" && (
                  <motion.div
                    key="dashboard"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3 }}
                    className="space-y-6"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-4">
                      <div>
                        <span className="text-xs font-mono text-[#4ADE80]">WORKSPACE / PROJECTS MANAGER</span>
                        <h3 className="text-xl font-bold text-white mt-0.5">Manage &amp; Organise Your Portfolio</h3>
                      </div>
                      <span className="rounded-full bg-[#4ADE80]/15 text-[#4ADE80] font-mono text-xs px-3 py-1 self-start sm:self-auto">
                        Live Admin State
                      </span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {sampleProjects.map((p) => (
                        <div key={p.id} className="rounded-xl border border-white/10 bg-white/[0.03] p-4 flex flex-col justify-between gap-3">
                          <div>
                            <span className="text-[10px] font-mono text-white/50">{p.category}</span>
                            <h4 className="text-sm font-bold text-white mt-1">{p.title}</h4>
                          </div>
                          <div className="flex items-center justify-between pt-2 border-t border-white/5">
                            <Button
                              type="button"
                              onClick={() => toggleProjectStatus(p.id)}
                              className={`text-[10px] font-mono px-2 py-0.5 rounded cursor-pointer transition-colors ${
                                p.status === "Published" ? "bg-[#4ADE80]/20 text-[#4ADE80]" : "bg-white/10 text-white/60"
                              }`}
                            >
                              {p.status}
                            </Button>
                            <span className="text-[10px] font-mono text-white/40">ID: #0{p.id}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                    <p className="text-xs text-white/60">
                      💡 Click <strong className="text-white">Published / Draft</strong> on any item to instantly toggle its visibility across your API response.
                    </p>
                  </motion.div>
                )}

                {activeTab === "api" && (
                  <motion.div
                    key="api"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3 }}
                    className="space-y-6"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-4">
                      <div>
                        <span className="text-xs font-mono text-[#38BDF8]">GLOBAL EDGE REST API ENDPOINT</span>
                        <h3 className="text-xl font-bold text-white mt-0.5">Instant JSON Serialization</h3>
                      </div>
                      <button
                        type="button"
                        onClick={handleCopyApi}
                        className="flex items-center gap-1.5 text-xs font-mono bg-[#38BDF8]/20 text-[#38BDF8] px-3 py-1.5 rounded-lg hover:bg-[#38BDF8]/30 transition-colors self-start sm:self-auto cursor-pointer"
                      >
                        {copiedSnippet ? <Check className="h-4 w-4 text-[#4ADE80]" /> : <Copy className="h-4 w-4" />}
                        <span>{copiedSnippet ? "Endpoint Copied!" : "Copy API URL"}</span>
                      </button>
                    </div>

                    <pre className="text-xs font-mono text-[#38BDF8] bg-black/90 p-4 rounded-xl border border-white/10 overflow-x-auto leading-relaxed">
                      {`{
  "status": "success",
  "edge_latency": "12ms",
  "total_projects": 3,
  "data": [
    { "id": 1, "title": "AI Canvas Builder", "status": "Published" },
    { "id": 2, "title": "Fintech Mobile Core", "status": "Published" },
    { "id": 3, "title": "E-Commerce Edge Store", "status": "${sampleProjects[2].status}" }
  ]
}`}
                    </pre>
                    <p className="text-xs text-white/60">
                      ⚡ Delivered with sub-15ms edge response times across 300+ global PoPs. No static data.json files to commit.
                    </p>
                  </motion.div>
                )}

                {activeTab === "portfolio" && (
                  <motion.div
                    key="portfolio"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3 }}
                    className="space-y-6"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-4">
                      <div>
                        <span className="text-xs font-mono text-[#A855F7]">CONSUMER PORTFOLIO (NEXT.JS / ASTRO / HTML)</span>
                        <h3 className="text-xl font-bold text-white mt-0.5">Live Client-Side Hydration</h3>
                      </div>
                      <span className="rounded-full bg-[#A855F7]/15 text-[#A855F7] font-mono text-xs px-3 py-1 self-start sm:self-auto">
                        Auto-Revalidated
                      </span>
                    </div>

                    <div className="rounded-xl border border-white/10 bg-white/[0.02] p-5 space-y-3">
                      <p className="text-xs font-mono text-white/60">fetch(&apos;https://projectapi.firozkhan.site/api/v1/projects&apos;)</p>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        {sampleProjects.filter(p => p.status === "Published").map(p => (
                          <div key={p.id} className="rounded-lg bg-black/60 p-3 border border-white/10">
                            <span className="text-[10px] text-[#4ADE80] font-mono">● LIVE ON PORTFOLIO</span>
                            <p className="text-xs font-bold text-white mt-1">{p.title}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                    <p className="text-xs text-white/60">
                      🚀 When you toggle a project in the dashboard above, your portfolio fetches the fresh data automatically on next request.
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

          </div>
        </ScrollReveal>

        {/* Core Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <ScrollReveal direction="up" delay={0.1}>
            <GlowCard className="h-full">
              <div className="flex flex-col justify-between h-full rounded-2xl border border-white/15 bg-[#151711] p-8 backdrop-blur-md">
                <div>
                  <div className="grid h-12 w-12 place-items-center rounded-xl border border-[#4ADE80]/30 bg-[#4ADE80]/10 text-[#4ADE80] mb-6">
                    <LayoutGrid className="h-6 w-6" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2" style={{ fontFamily: "var(--font-unbounded), sans-serif" }}>
                    Central Workspace
                  </h3>
                  <p className="text-sm text-white/70 leading-relaxed">
                    Organize your entire developer career, freelance client showcases, and experimental projects in one intuitive dashboard.
                  </p>
                </div>
                <div className="mt-8 pt-4 border-t border-white/10 flex items-center gap-2 text-xs font-mono text-[#4ADE80]">
                  <CheckCircle2 className="h-4 w-4" /> 100% Visual Management
                </div>
              </div>
            </GlowCard>
          </ScrollReveal>

          <ScrollReveal direction="up" delay={0.2}>
            <GlowCard className="h-full">
              <div className="flex flex-col justify-between h-full rounded-2xl border border-white/15 bg-[#151711] p-8 backdrop-blur-md">
                <div>
                  <div className="grid h-12 w-12 place-items-center rounded-xl border border-[#38BDF8]/30 bg-[#38BDF8]/10 text-[#38BDF8] mb-6">
                    <Database className="h-6 w-6" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2" style={{ fontFamily: "var(--font-unbounded), sans-serif" }}>
                    Public REST API
                  </h3>
                  <p className="text-sm text-white/70 leading-relaxed">
                    Query clean, structured JSON endpoints secured by read-only API tokens. Compatible with any stack or hosting provider.
                  </p>
                </div>
                <div className="mt-8 pt-4 border-t border-white/10 flex items-center gap-2 text-xs font-mono text-[#38BDF8]">
                  <CheckCircle2 className="h-4 w-4" /> Sub-15ms Edge Response
                </div>
              </div>
            </GlowCard>
          </ScrollReveal>

          <ScrollReveal direction="up" delay={0.3}>
            <GlowCard className="h-full">
              <div className="flex flex-col justify-between h-full rounded-2xl border border-white/15 bg-[#151711] p-8 backdrop-blur-md">
                <div>
                  <div className="grid h-12 w-12 place-items-center rounded-xl border border-[#A855F7]/30 bg-[#A855F7]/10 text-[#A855F7] mb-6">
                    <Globe className="h-6 w-6" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2" style={{ fontFamily: "var(--font-unbounded), sans-serif" }}>
                    Any Portfolio Tech
                  </h3>
                  <p className="text-sm text-white/70 leading-relaxed">
                    Build your portfolio in Next.js, Astro, React, or static HTML. Simply fetch the REST endpoint and render your projects instantly.
                  </p>
                </div>
                <div className="mt-8 pt-4 border-t border-white/10 flex items-center gap-2 text-xs font-mono text-[#A855F7]">
                  <CheckCircle2 className="h-4 w-4" /> Zero NPM Package Needed
                </div>
              </div>
            </GlowCard>
          </ScrollReveal>
        </div>

      </main>
    </section>
  );
}
