"use client";

import { useRef, useState, useEffect } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import {
  Database,
  Globe2,
  Image as ImageIcon,
  Code2,
  ChevronRight,
  ChevronLeft,
  Sparkles,
  ArrowRight
} from "@/src/Components/DynamicIcons";
import Lenis from "lenis";

interface JourneyStation {
  id: string;
  stationNum: string;
  eyebrow: string;
  title: string;
  tagline: string;
  description: string;
  tags: string[];
  metrics: { label: string; value: string }[];
  accent: string;
}

const STATIONS: JourneyStation[] = [
  {
    id: "schema",
    stationNum: "01",
    eyebrow: "STATION 01 // DATA CORE",
    title: "Zero-Migration Dynamic Schema",
    tagline: "Your project models, configured visually in seconds.",
    description:
      "Define rich developer project fields, media galleries, git repos, tech stacks, and custom JSON metadata without touching a database migration or writing boilerplate SQL schemas.",
    tags: ["Visual Schema", "Typed Fields", "Instant Serialization", "Version History"],
    metrics: [
      { label: "Schema Setup", value: "30 sec" },
      { label: "Data Integrity", value: "Strict Type Check" },
    ],
    accent: "#4ADE80",
  },
  {
    id: "edge",
    stationNum: "02",
    eyebrow: "STATION 02 // GLOBAL DISTRIBUTION",
    title: "Global Edge REST Engine",
    tagline: "Ultra-low latency across 300+ Edge Points of Presence.",
    description:
      "Every project update auto-invalidates worldwide cache keys. Query your data with advanced filters, pagination, category sorting, and full-text search with sub-15ms edge response times.",
    tags: ["Worldwide PoPs", "Instant Cache Purge", "Brotli/Gzip", "Auto Pagination"],
    metrics: [
      { label: "Edge Latency", value: "< 14ms" },
      { label: "Global Coverage", value: "300+ PoPs" },
    ],
    accent: "#38BDF8",
  },
  {
    id: "media",
    stationNum: "03",
    eyebrow: "STATION 03 // ASSET ACCELERATION",
    title: "Automated Media Transformation",
    tagline: "Next-gen AVIF & WebP delivery straight from edge CDN.",
    description:
      "Upload high-res screenshots, demo screencasts, and SVG icons. ProjectAPI compresses, converts, and generates fluid responsive srcset attributes automatically via Cloudinary and ImageKit.",
    tags: ["AVIF / WebP Auto", "Lossless Comp", "-85% File Size", "Adaptive Bitrate"],
    metrics: [
      { label: "Bandwidth Saved", value: "85%" },
      { label: "Format Transcode", value: "Realtime" },
    ],
    accent: "#F43F5E",
  },
  {
    id: "sdk",
    stationNum: "04",
    eyebrow: "STATION 04 // UNIVERSAL CONSUMPTION",
    title: "One Snippet. Every Modern Stack.",
    tagline: "Copy typed queries into React, Next.js, Astro, or Svelte.",
    description:
      "No custom API client dependencies required. Copy ready-made, type-safe code snippets that hydrate your portfolio, agency showcase, or client sites with automatic revalidation.",
    tags: ["Next.js Server Actions", "React Hook", "Astro SSG", "Zero-Config Types"],
    metrics: [
      { label: "TypeScript Ready", value: "100%" },
      { label: "Client Bundle", value: "0 KB" },
    ],
    accent: "#A855F7",
  },
];

export default function ScrollJourneySection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const horizontalTrackRef = useRef<HTMLDivElement>(null);

  const [activeStationIndex, setActiveStationIndex] = useState(0);
  const [copiedSnippet, setCopiedSnippet] = useState(false);
  const [livePingActive, setLivePingActive] = useState(false);
  const [edgeLatency, setEdgeLatency] = useState(12);

  // Scroll tracking across the 450vh container
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  // Transform vertical scroll progress into horizontal translation for the immersive track
  const xTransform = useTransform(smoothProgress, [0, 1], ["0%", "-75%"]);

  // Calculate active station from scroll progress
  useEffect(() => {
    const unsubscribe = scrollYProgress.on("change", (latest) => {
      const index = Math.min(
        STATIONS.length - 1,
        Math.floor(latest * STATIONS.length)
      );
      setActiveStationIndex(index);
    });
    return () => unsubscribe();
  }, [scrollYProgress]);

  // Jump to specific station smoothly
  const jumpToStation = (index: number) => {
    if (!containerRef.current) return;
    const start = containerRef.current.offsetTop;
    const height = containerRef.current.offsetHeight - window.innerHeight;
    const targetY = start + (index / (STATIONS.length - 1)) * height;

    const lenis = (window as unknown as { __lenis?: Lenis }).__lenis;
    if (lenis) {
      lenis.scrollTo(targetY, { duration: 1.4, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)) });
    } else {
      window.scrollTo({ top: targetY, behavior: "smooth" });
    }
  };

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedSnippet(true);
    setTimeout(() => setCopiedSnippet(false), 2000);
  };

  const triggerLivePing = () => {
    setLivePingActive(true);
    setEdgeLatency(Math.floor(Math.random() * 6) + 11);
    setTimeout(() => setLivePingActive(false), 800);
  };

  const currentStation = STATIONS[activeStationIndex];

  return (
    <section
      id="journey"
      ref={containerRef}
      className="relative h-[450vh] bg-[#0A0B07] text-[#FFFBF4] overflow-clip"
      aria-label="Immersive Horizontal Scroll Journey"
    >
      {/* Sticky Cinematic Viewport */}
      <div className="sticky top-0 h-screen w-full overflow-hidden flex flex-col justify-between py-6 px-4 sm:px-8 lg:px-16">

        {/* Dynamic Background Atmospheric Glow */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <motion.div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[60vw] max-w-[850px] max-h-[850px] rounded-full blur-[160px] opacity-20 transition-colors duration-1000"
            style={{
              background: `radial-gradient(circle, ${currentStation.accent} 0%, rgba(10,11,7,0) 70%)`,
            }}
          />
          {/* Subtle grid pattern overlay */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)]" />
        </div>

        {/* Top Header Navigation & Progress Bar */}
        <div className="relative z-30 flex items-center justify-between border-b border-[#FFFBF4]/10 pb-4 backdrop-blur-md">
          <div className="flex items-center gap-3">
            <motion.span
              key={currentStation.stationNum}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="flex h-8 w-8 items-center justify-center rounded-xl border border-white/20 bg-white/5 font-mono text-xs font-bold shadow-inner"
              style={{ color: currentStation.accent, borderColor: `${currentStation.accent}40` }}
            >
              {currentStation.stationNum}
            </motion.span>
            <div>
              <p className="text-[10px] font-mono tracking-widest uppercase text-[#FFFBF4]/50">
                CINEMATIC HORIZONTAL DYNAMICS
              </p>
              <h2 className="text-xs sm:text-sm font-semibold tracking-wide text-[#FFFBF4]">
                {currentStation.title}
              </h2>
            </div>
          </div>

          {/* Station Quick Jump Pills */}
          <div className="hidden md:flex items-center gap-1.5 rounded-full border border-white/10 bg-black/40 p-1 backdrop-blur-xl shadow-2xl">
            {STATIONS.map((station, i) => (
              <button
                key={station.id}
                type="button"
                onClick={() => jumpToStation(i)}
                className={`flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-medium transition-all duration-300 cursor-pointer ${
                  activeStationIndex === i
                    ? "text-[#0A0B07] font-semibold shadow-[0_0_20px_rgba(255,255,255,0.2)]"
                    : "text-[#FFFBF4]/60 hover:text-[#FFFBF4] hover:bg-white/5"
                }`}
                style={{
                  backgroundColor: activeStationIndex === i ? station.accent : "transparent",
                }}
              >
                <span className="font-mono">{station.stationNum}</span>
                <span className="hidden xl:inline">{station.title.split(" ")[0]}</span>
              </button>
            ))}
          </div>

          {/* Stepper Controllers */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={activeStationIndex === 0}
              onClick={() => jumpToStation(Math.max(0, activeStationIndex - 1))}
              aria-label="Previous station"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-[#FFFBF4]/70 transition-all hover:bg-white/10 hover:text-[#FFFBF4] disabled:opacity-30 disabled:pointer-events-none cursor-pointer backdrop-blur-md"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              disabled={activeStationIndex === STATIONS.length - 1}
              onClick={() => jumpToStation(Math.min(STATIONS.length - 1, activeStationIndex + 1))}
              aria-label="Next station"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-[#FFFBF4]/70 transition-all hover:bg-white/10 hover:text-[#FFFBF4] disabled:opacity-30 disabled:pointer-events-none cursor-pointer backdrop-blur-md"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Horizontal Scroll Track Container */}
        <div className="relative z-20 flex-1 flex items-center overflow-hidden my-4">
          <motion.div
            ref={horizontalTrackRef}
            style={{ x: xTransform }}
            className="flex gap-6 lg:gap-10 w-[400%] h-[85%] items-center"
          >
            {STATIONS.map((station, index) => {
              const isActive = activeStationIndex === index;
              return (
                <div
                  key={station.id}
                  className={`w-[100vw] sm:w-[90vw] lg:w-[calc(25vw-2rem)] h-full rounded-3xl border transition-all duration-500 flex flex-col justify-between p-6 lg:p-8 relative overflow-hidden backdrop-blur-2xl ${
                    isActive
                      ? "border-white/30 bg-[#12140F]/95 shadow-[0_30px_100px_rgba(0,0,0,0.9)] scale-[1.02]"
                      : "border-white/10 bg-[#0E100B]/70 opacity-60 scale-95 hover:opacity-90"
                  }`}
                  style={{
                    boxShadow: isActive ? `0 25px 60px -10px ${station.accent}20` : undefined,
                  }}
                >
                  {/* Card Header & Number */}
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="inline-flex items-center gap-2 text-xs font-mono tracking-widest" style={{ color: station.accent }}>
                        <Sparkles className="h-3.5 w-3.5" />
                        <span>{station.eyebrow}</span>
                      </div>
                      <span className="font-mono text-xs text-[#FFFBF4]/40">
                        {station.stationNum} / 04
                      </span>
                    </div>

                    <h3
                      className="text-xl sm:text-2xl lg:text-3xl font-bold tracking-tight text-[#FFFBF4] leading-snug"
                      style={{ fontFamily: "var(--font-unbounded), sans-serif" }}
                    >
                      {station.title}
                    </h3>

                  <div className="rounded-xl border border-[#FFFBF4]/15 bg-black/40 p-3.5 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-[#FFFBF4]">project.metrics</span>
                      <span className="text-[10px] font-mono text-[#4ADE80]">JSON Custom</span>
                    </div>
                    <div className="text-[11px] font-mono text-[#FFFBF4]/70">
                      {`{ "stars": 1420, "license": "MIT" }`}
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-[#FFFBF4]/10 text-xs text-[#FFFBF4]/60">
                  <span className="font-mono">Sync Mode: Real-time Multi-tenant</span>
                  <span className="text-[#4ADE80] flex items-center gap-1">
                    <CheckCircle2 className="h-3.5 w-3.5" /> Auto-validated
                  </span>
                </div>
              </div>
            )}

            {activeStationIndex === 1 && (
              /* Station 2: Global Edge REST Engine */
              <div className="flex-1 flex flex-col justify-between">
                <div className="flex items-center justify-between pb-3 border-b border-[#FFFBF4]/10">
                  <div className="flex items-center gap-2 text-xs font-mono text-[#FFFBF4]/70">
                    <Globe2 className="h-4 w-4 text-[#4ADE80]" />
                    <span>Edge Network Monitor // 300+ PoPs</span>
                  </div>
                  <button
                    type="button"
                    onClick={triggerLivePing}
                    className="flex items-center gap-1.5 rounded-full border border-[#4ADE80]/40 bg-[#4ADE80]/15 px-2.5 py-1 text-[11px] font-mono text-[#4ADE80] transition-colors hover:bg-[#4ADE80]/25 cursor-pointer"
                  >
                    <Activity className={`h-3 w-3 ${livePingActive ? "animate-spin" : ""}`} />
                    <span>Ping Edge ({edgeLatency}ms)</span>
                  </button>
                </div>

                <div className="my-auto space-y-3 py-2">
                  <div className="rounded-xl border border-[#FFFBF4]/15 bg-black/50 p-3 font-mono text-xs">
                    <div className="flex items-center justify-between text-[#FFFBF4]/60 mb-1">
                      <span>ENDPOINT ROUTE</span>
                      <span className="text-[#4ADE80]">HTTP/3 200 OK</span>
                    </div>
                    <p className="text-[#FFFBF4] break-all">
                      GET https:/projectapi.firozkhan.site/projects?featured=true
                    </p>

                    <p className="text-xs text-[#FFFBF4]/60 leading-relaxed">
                      {station.description}
                    </p>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {station.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-0.5 text-[11px] text-[#FFFBF4]/80"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      handleCopy(
                        selectedSdkTab === "nextjs"
                          ? `// In your Next.js page or component\nexport default async function Page() {\n  const res = await fetch('https:/projectapi.firozkhan.site/projects', {\n    headers: { 'accesskey': ' YOUR_API_KEY' },\n    next: { revalidate: 3600 }\n  });\n  const { data: projects } = await res.json();\n  return <ProjectsGrid items={projects} />;\n}`
                          : `curl -X GET https:/projectapi.firozkhan.site/projects \\\n  -H "accesskey: YOUR_API_KEY"`
                      )
                    }
                    className="flex items-center gap-1 rounded-md border border-[#FFFBF4]/20 bg-white/[0.04] px-2.5 py-1 text-xs text-[#FFFBF4] transition-colors hover:bg-white/10 cursor-pointer"
                  >
                    {copiedSnippet ? (
                      <>
                        <Check className="h-3 w-3 text-[#4ADE80]" />
                        <span className="text-[#4ADE80]">Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" />
                        <span>Copy Code</span>
                      </>
                    )}

                <div className="my-auto py-2">
                  <pre className="rounded-xl border border-[#FFFBF4]/10 bg-black/60 p-3.5 font-mono text-[11px] sm:text-xs leading-relaxed text-[#FFFBF4]/90 overflow-x-auto">
                    {selectedSdkTab === "nextjs" && (
                      <code>
                        <span className="text-[#FFFBF4]/50">{"// Next.js App Router (Server Component)"}</span>{"\n"}
                        <span className="text-[#4ADE80]">export default async function</span>{" "}
                        <span className="text-[#FFFBF4]">Portfolio()</span> {"{\n"}
                        {"  "}
                        <span className="text-[#4ADE80]">const</span> res ={" "}
                        <span className="text-[#4ADE80]">await</span> fetch(
                        <span className="text-[#D8CFBC]">&apos;https:/projectapi.firozkhan.site/projects&apos;</span>, {"{\n"}
                        {"    "}headers: {"{ "}
                        <span className="text-[#D8CFBC]">&apos;accesskey&apos;</span>:{" "}
                        <span className="text-[#D8CFBC]">&apos;proj_live_sec_99a&apos;</span>
                        {" },\n"}
                        {"    "}next: {"{ revalidate: 60 }\n"}
                        {"  }"});{"\n"}
                        {"  "}
                        <span className="text-[#4ADE80]">const</span> {"{ data: projects }"} ={" "}
                        <span className="text-[#4ADE80]">await</span> res.json();{"\n"}
                        {"  "}
                        <span className="text-[#4ADE80]">return</span> &lt;
                        <span className="text-[#4ADE80]">ProjectShowcase</span> items={"{"}projects{"}"} /&gt;;{"\n"}
                        {"}"}
                      </code>
                    )}
                    {selectedSdkTab === "react" && (
                      <code>
                        <span className="text-[#FFFBF4]/50">{"// React Query Hook"}</span>{"\n"}
                        <span className="text-[#4ADE80]">import</span> {"{ useQuery }"} from{" "}
                        <span className="text-[#D8CFBC]">&apos;@tanstack/react-query&apos;</span>;{"\n\n"}
                        <span className="text-[#4ADE80]">export function</span> useProjects() {"{\n"}
                        {"  "}return useQuery({"{ \n"}
                        {"    "}queryKey: [<span className="text-[#D8CFBC]">&apos;projects&apos;</span>],{"\n"}
                        {"    "}queryFn: () =&gt; fetch(
                        <span className="text-[#D8CFBC]">&apos;https:/projectapi.firozkhan.site/projects&apos;</span>
                        ).then(r =&gt; r.json()){"\n"}
                        {"  }"});{"\n"}
                        {"}"}
                      </code>
                    )}
                    {selectedSdkTab === "astro" && (
                      <code>
                        <span className="text-[#FFFBF4]/50">---</span>{"\n"}
                        <span className="text-[#FFFBF4]/50">{"// src/pages/projects.astro"}</span>{"\n"}
                        <span className="text-[#4ADE80]">const</span> response ={" "}
                        <span className="text-[#4ADE80]">await</span> fetch(
                        <span className="text-[#D8CFBC]">&apos;https:/projectapi.firozkhan.site/projects&apos;</span>);{"\n"}
                        <span className="text-[#4ADE80]">const</span> {"{ data: projects }"} ={" "}
                        <span className="text-[#4ADE80]">await</span> response.json();{"\n"}
                        <span className="text-[#FFFBF4]/50">---</span>{"\n"}
                        &lt;Layout title=&quot;Works&quot;&gt;{"\n"}
                        {"  "}&#123;projects.map(p =&gt; &lt;ProjectCard key=&#123;p.id&#125; &#123;...p&#125; /&gt;)&#125;{"\n"}
                        &lt;/Layout&gt;
                      </code>
                    )}
                    {selectedSdkTab === "curl" && (
                      <code>
                        <span className="text-[#FFFBF4]/50">{"# Direct Terminal Test"}</span>{"\n"}
                        curl -X GET https:/projectapi.firozkhan.site/projects \{"\n"}
                        {"  "}-H &quot;accesskey: Bearer proj_live_demo_key&quot; \{"\n"}
                        {"  "}-H &quot;Accept: application/json&quot;
                      </code>
                    )}
                  </div>

                  {/* Station Metrics */}
                  <div className="grid grid-cols-2 gap-3 pt-3 border-t border-white/10">
                    {station.metrics.map((metric) => (
                      <div key={metric.label} className="rounded-xl bg-white/[0.02] p-2.5 border border-white/5">
                        <p className="text-[10px] font-mono uppercase text-white/50">{metric.label}</p>
                        <p className="text-sm sm:text-base font-bold text-white mt-0.5" style={{ color: station.accent }}>
                          {metric.value}
                        </p>
                      </div>
                    ))}
                  </div>

                </div>
              );
            })}
          </motion.div>
        </div>

        {/* Bottom Progress Bar & Indicator */}
        <div className="relative z-30 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-[#FFFBF4]/10 pt-4">
          <div className="flex items-center gap-3 w-full sm:w-auto">
            <span className="flex h-2.5 w-2.5 rounded-full animate-ping" style={{ backgroundColor: currentStation.accent }} />
            <span className="text-xs font-mono tracking-wider text-[#FFFBF4]/70">
              STATION {activeStationIndex + 1} OF 04 — SCROLL TO EXPLORE HORIZON
            </span>
          </div>

          {/* Smooth Progress Indicator Bar */}
          <div className="w-full sm:w-64 h-1.5 rounded-full bg-white/10 overflow-hidden">
            <motion.div
              className="h-full rounded-full"
              style={{
                width: "100%",
                scaleX: smoothProgress,
                transformOrigin: "left",
                backgroundColor: currentStation.accent,
              }}
            />
          </div>
        </div>

      </div>
    </section>
  );
}
