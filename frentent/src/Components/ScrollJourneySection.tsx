"use client";

import { useRef, useState, useEffect, useLayoutEffect } from "react";
import { motion } from "framer-motion";
import {
  Database,
  Globe2,
  Image as ImageIcon,
  Code2,
  ChevronRight,
  ChevronLeft,
  Sparkles,
  ArrowRight,
  Check,
  Copy,
  Activity,
  CheckCircle2
} from "@/src/Components/DynamicIcons";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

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
  const trackRef = useRef<HTMLDivElement>(null);

  const [activeStationIndex, setActiveStationIndex] = useState(0);
  const [copiedSnippet, setCopiedSnippet] = useState(false);
  const [selectedSdkTab, setSelectedSdkTab] = useState<"nextjs" | "react" | "astro" | "curl">("nextjs");
  const [livePingActive, setLivePingActive] = useState(false);
  const [edgeLatency, setEdgeLatency] = useState(12);

  useLayoutEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const container = containerRef.current;
      const track = trackRef.current;
      if (!container || !track) return;

      const getScrollAmount = () => track.scrollWidth - window.innerWidth;

      const tween = gsap.to(track, {
        x: () => -getScrollAmount(),
        ease: "none",
        scrollTrigger: {
          trigger: container,
          pin: true,
          pinSpacing: true,
          scrub: 1,
          anticipatePin: 1,
          end: () => `+=${getScrollAmount()}`,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const progress = self.progress;
            const index = Math.min(
              STATIONS.length - 1,
              Math.floor(progress * STATIONS.length)
            );
            setActiveStationIndex(index);
          },
        },
      });

      return () => {
        tween.kill();
      };
    }, containerRef);

    return () => {
      ctx.revert();
    };
  }, []);

  // Jump to specific station smoothly
  const jumpToStation = (index: number) => {
    if (!containerRef.current) return;
    const start = containerRef.current.offsetTop;
    const totalScroll = trackRef.current ? trackRef.current.scrollWidth - window.innerWidth : window.innerHeight * 3;
    const targetY = start + (index / (STATIONS.length - 1)) * totalScroll;

    const lenis = (window as unknown as { __lenis?: Lenis }).__lenis;
    if (lenis) {
      lenis.scrollTo(targetY, { duration: 1.2, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)) });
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
      className="relative  bg-[#11120D] text-[#FFFBF4] overflow-hidden"
      aria-label="Editorial Horizontal Scroll Journey"
    >
      {/* Pinned Cinematic Viewport */}
      <div className="sticky top-0  w-full overflow-hidden flex flex-col justify-between py-6 px-4 sm:px-8 lg:px-16">

        {/* Dynamic Background Atmospheric Glow */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[70vw] h-[70vw] max-w-[900px] max-h-[900px] rounded-full blur-[180px] opacity-15 transition-all duration-1000"
            style={{
              background: `radial-gradient(circle, ${currentStation.accent} 0%, rgba(17,18,13,0) 70%)`,
            }}
          />
          {/* Editorial grid lines */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:5rem_5rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)]" />
        </div>

        {/* Top Header Navigation & Progress Bar */}
        <div className="relative z-30 flex items-center justify-between border-b border-[#FFFBF4]/15 pb-4 backdrop-blur-md">
          <div className="flex items-center gap-3">
            <motion.span
              key={currentStation.stationNum}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/20 bg-white/5 font-mono text-sm font-bold shadow-inner"
              style={{ color: currentStation.accent, borderColor: `${currentStation.accent}50` }}
            >
              {currentStation.stationNum}
            </motion.span>
            <div>
              <p className="text-[10px] font-mono tracking-widest uppercase text-[#FFFBF4]/50">
                EDITORIAL SCROLL TRANSITION // GSAP TRIGGER
              </p>
              <h2 className="text-xs sm:text-sm font-semibold tracking-wide text-[#FFFBF4]">
                {currentStation.title}
              </h2>
            </div>
          </div>

          {/* Station Quick Jump Pills */}
          <div className="hidden md:flex items-center gap-1.5 rounded-full border border-white/15 bg-black/50 p-1 backdrop-blur-xl shadow-2xl">
            {STATIONS.map((station, i) => (
              <button
                key={station.id}
                type="button"
                onClick={() => jumpToStation(i)}
                className={`flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium transition-all duration-300 cursor-pointer ${
                  activeStationIndex === i
                    ? "text-[#11120D] font-semibold shadow-[0_0_25px_rgba(255,255,255,0.25)]"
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
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/[0.04] text-[#FFFBF4]/80 transition-all hover:bg-white/10 hover:text-[#FFFBF4] disabled:opacity-30 disabled:pointer-events-none cursor-pointer backdrop-blur-md"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              disabled={activeStationIndex === STATIONS.length - 1}
              onClick={() => jumpToStation(Math.min(STATIONS.length - 1, activeStationIndex + 1))}
              aria-label="Next station"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/[0.04] text-[#FFFBF4]/80 transition-all hover:bg-white/10 hover:text-[#FFFBF4] disabled:opacity-30 disabled:pointer-events-none cursor-pointer backdrop-blur-md"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Horizontal Editorial Panels Track */}
        <div className="relative z-20 flex-1 flex items-center overflow-hidden my-4">
          <div
            ref={trackRef}
            className="flex gap-8 lg:gap-12 w-max items-center px-4 sm:px-8"
          >
            {STATIONS.map((station, index) => {
              const isActive = activeStationIndex === index;
              return (
                <div
                  key={station.id}
                  className={`w-[88vw] sm:w-[75vw] lg:w-[65vw] xl:w-[55vw] h-[72vh] lg:h-[70vh] rounded-3xl border transition-all duration-700 flex flex-col justify-between p-8 sm:p-10 lg:p-12 relative overflow-hidden backdrop-blur-2xl ${
                    isActive
                      ? "border-white/30 bg-[#161811]/95 shadow-[0_40px_120px_rgba(0,0,0,0.95)] scale-100 opacity-100"
                      : "border-white/10 bg-[#13140F]/80 opacity-50 scale-[0.96] hover:opacity-80"
                  }`}
                  style={{
                    boxShadow: isActive ? `0 30px 80px -15px ${station.accent}25` : undefined,
                  }}
                >
                  {/* Oversized Background Watermark Number */}
                  <div className="absolute -right-6 -bottom-10 pointer-events-none select-none opacity-[0.04] font-mono text-[14rem] sm:text-[18rem] lg:text-[22rem] font-black leading-none text-white">
                    {station.stationNum}
                  </div>

                  {/* Card Header */}
                  <div className="space-y-4 relative z-10">
                    <div className="flex items-center justify-between">
                      <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-mono tracking-widest uppercase" style={{ color: station.accent }}>
                        <Sparkles className="h-4 w-4" />
                        <span>{station.eyebrow}</span>
                      </div>
                      <span className="font-mono text-xs sm:text-sm text-[#FFFBF4]/40">
                        {station.stationNum} / 04
                      </span>
                    </div>

                    <h3
                      className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold tracking-tight text-[#FFFBF4] leading-[1.1]"
                      style={{ fontFamily: "var(--font-unbounded), sans-serif" }}
                    >
                      {station.title}
                    </h3>

                    <p className="text-sm sm:text-base font-medium text-[#FFFBF4]/90">
                      {station.tagline}
                    </p>

                    <p className="text-xs sm:text-sm text-[#FFFBF4]/70 leading-relaxed max-w-2xl">
                      {station.description}
                    </p>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-2 pt-2">
                      {station.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-white/15 bg-white/[0.04] px-3 py-1 text-xs text-[#FFFBF4]/80 backdrop-blur-md"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Interactive Embedded Widget per Station */}
                  <div className="my-4 relative z-10 rounded-2xl border border-white/15 bg-black/60 p-5 flex flex-col justify-between shadow-2xl backdrop-blur-xl">
                    {index === 0 && (
                      <div className="space-y-3">
                        <div className="flex items-center justify-between text-xs font-mono text-[#FFFBF4]/80 pb-2 border-b border-white/15">
                          <span className="flex items-center gap-2 text-[#4ADE80]">
                            <Database className="h-4 w-4" /> Schema Live Preview
                          </span>
                          <span className="text-[10px] text-[#4ADE80] bg-[#4ADE80]/15 px-2.5 py-0.5 rounded-full flex items-center gap-1 font-semibold">
                            <CheckCircle2 className="h-3 w-3" /> Synced & Validated
                          </span>
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                          <div className="rounded-xl bg-white/5 p-3 border border-white/10">
                            <p className="text-[10px] font-mono text-white/50">model.name</p>
                            <p className="text-xs sm:text-sm font-bold text-white mt-1">ProjectHub.core</p>
                          </div>
                          <div className="rounded-xl bg-white/5 p-3 border border-white/10">
                            <p className="text-[10px] font-mono text-white/50">validation</p>
                            <p className="text-xs sm:text-sm font-bold text-[#4ADE80] mt-1">Strict TypeScript</p>
                          </div>
                        </div>
                      </div>
                    )}

                    {index === 1 && (
                      <div className="space-y-3">
                        <div className="flex items-center justify-between text-xs font-mono text-[#FFFBF4]/80 pb-2 border-b border-white/15">
                          <span className="flex items-center gap-2 text-[#38BDF8]">
                            <Globe2 className="h-4 w-4" /> Global Edge PoP Latency
                          </span>
                          <button
                            type="button"
                            onClick={triggerLivePing}
                            className="text-[11px] bg-[#38BDF8]/20 text-[#38BDF8] px-3 py-1 rounded-full cursor-pointer hover:bg-[#38BDF8]/30 transition-all font-semibold flex items-center gap-1.5 shadow-md"
                          >
                            <Activity className={`h-3 w-3 ${livePingActive ? "animate-spin" : ""}`} />
                            {livePingActive ? "Pinging..." : `Live Ping (${edgeLatency}ms)`}
                          </button>
                        </div>
                        <div className="grid grid-cols-2 gap-3 text-center">
                          <div className="rounded-xl bg-white/5 p-3 border border-white/10">
                            <p className="text-[10px] font-mono text-white/50">US EAST (N. VIRGINIA)</p>
                            <p className="text-sm font-bold text-[#38BDF8] mt-1">{edgeLatency}ms</p>
                          </div>
                          <div className="rounded-xl bg-white/5 p-3 border border-white/10">
                            <p className="text-[10px] font-mono text-white/50">EU CENTRAL (FRANKFURT)</p>
                            <p className="text-sm font-bold text-[#38BDF8] mt-1">18ms</p>
                          </div>
                        </div>
                      </div>
                    )}

                    {index === 2 && (
                      <div className="space-y-3">
                        <div className="flex items-center justify-between text-xs font-mono text-[#FFFBF4]/80 pb-2 border-b border-white/15">
                          <span className="flex items-center gap-2 text-[#F43F5E]">
                            <ImageIcon className="h-4 w-4" /> AVIF & WebP Compressor
                          </span>
                          <span className="text-[10px] text-[#F43F5E] bg-[#F43F5E]/15 px-2.5 py-0.5 rounded-full font-semibold">-85% Size Reduction</span>
                        </div>
                        <div className="flex items-center justify-between text-xs bg-white/5 p-3 rounded-xl border border-white/10">
                          <span className="text-white/70 font-mono">Raw Assets (3.8MB)</span>
                          <ArrowRight className="h-4 w-4 text-white/40" />
                          <span className="text-[#F43F5E] font-bold font-mono">Optimized AVIF (380KB)</span>
                        </div>
                      </div>
                    )}

                    {index === 3 && (
                      <div className="space-y-3">
                        <div className="flex items-center justify-between text-xs font-mono text-[#FFFBF4]/80 pb-2 border-b border-white/15">
                          <span className="flex items-center gap-2 text-[#A855F7]">
                            <Code2 className="h-4 w-4" /> Universal SDK Snippet
                          </span>
                          <div className="flex items-center gap-1.5">
                            {(["nextjs", "react", "astro", "curl"] as const).map((tab) => (
                              <button
                                key={tab}
                                type="button"
                                onClick={() => setSelectedSdkTab(tab)}
                                className={`px-2 py-1 text-[10px] rounded-md font-mono uppercase cursor-pointer transition-all ${
                                  selectedSdkTab === tab ? "bg-[#A855F7] text-white font-bold shadow-md" : "bg-white/5 text-white/60 hover:text-white"
                                }`}
                              >
                                {tab}
                              </button>
                            ))}
                            <button
                              type="button"
                              onClick={() => handleCopy("await fetch('https://projectapi.firozkhan.site/projects')")}
                              className="text-[10px] bg-[#A855F7]/20 text-[#A855F7] px-2.5 py-1 rounded-md cursor-pointer hover:bg-[#A855F7]/30 transition-colors flex items-center gap-1 font-semibold"
                            >
                              {copiedSnippet ? <Check className="h-3.5 w-3.5 text-[#4ADE80]" /> : <Copy className="h-3.5 w-3.5" />}
                              {copiedSnippet ? "Copied" : "Copy"}
                            </button>
                          </div>
                        </div>
                        <pre className="text-xs font-mono text-white/90 bg-black/60 p-3 rounded-xl border border-white/10 overflow-x-auto">
                          {selectedSdkTab === "nextjs" && `const res = await fetch('https://projectapi.firozkhan.site/projects');`}
                          {selectedSdkTab === "react" && `const { data } = useQuery(['projects'], fetchProjects);`}
                          {selectedSdkTab === "astro" && `const projects = await Astro.glob('../projects/*.md');`}
                          {selectedSdkTab === "curl" && `curl -X GET https://projectapi.firozkhan.site/projects`}
                        </pre>
                      </div>
                    )}
                  </div>

                  {/* Station Metrics */}
                  <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/15 relative z-10">
                    {station.metrics.map((metric) => (
                      <div key={metric.label} className="rounded-2xl bg-white/[0.03] p-3.5 border border-white/10 backdrop-blur-md">
                        <p className="text-[11px] font-mono uppercase text-white/50 tracking-wider">{metric.label}</p>
                        <p className="text-base sm:text-lg font-bold text-white mt-1" style={{ color: station.accent }}>
                          {metric.value}
                        </p>
                      </div>
                    ))}
                  </div>

                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom Progress Bar & Indicator */}
        <div className="relative z-30 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-[#FFFBF4]/15 pt-4">
          <div className="flex items-center gap-3 w-full sm:w-auto">
            <span className="flex h-3 w-3 rounded-full animate-ping" style={{ backgroundColor: currentStation.accent }} />
            <span className="text-xs font-mono tracking-wider text-[#FFFBF4]/70">
              STATION {activeStationIndex + 1} OF 04 — GSAP PINNED EDITORIAL HORIZON
            </span>
          </div>

          {/* Smooth Progress Indicator Bar */}
          <div className="w-full sm:w-80 h-2 rounded-full bg-white/10 overflow-hidden p-0.5 border border-white/10">
            <div
              className="h-full rounded-full transition-all duration-300"
              style={{
                width: `${((activeStationIndex + 1) / STATIONS.length) * 100}%`,
                backgroundColor: currentStation.accent,
                boxShadow: `0 0 15px ${currentStation.accent}`,
              }}
            />
          </div>
        </div>

      </div>
    </section>
  );
}
