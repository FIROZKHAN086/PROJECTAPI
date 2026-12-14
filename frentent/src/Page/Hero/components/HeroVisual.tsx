"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import {
  Terminal,
  Play,
  Copy,
  Check,
  Sparkles,
  CheckCircle2,
} from "@/src/Components/DynamicIcons";
import { visualEntrance } from "@/src/Page/Hero/lib/variants";

const CODE_DATA: Record<string, string> = {
  json: `{
  "status": "success",
  "latency": "12ms",
  "region": "global-edge-300+",
  "data": {
    "id": "proj_9941a",
    "title": "Autonomous Agent Workspace",
    "slug": "autonomous-agent-workspace",
    "category": "developer-tools",
    "stack": ["Next.js", "TypeScript", "TailwindCSS", "PostgreSQL"],
    "endpoint": "https://projectapi.firozkhan.site/api/v1/projects",
    "metrics": {
      "github_stars": 3420,
      "cache_status": "HIT",
      "edge_region": "iad1"
    }
  }
}`,
  nextjs: `// Next.js 15 App Router (Server Component)
import { ProjectCard } from "@/components/ProjectCard";

export default async function Showcase() {
  const res = await fetch("https://projectapi.firozkhan.site/api/v1/projects", {
    headers: { accesskey: process.env.API_KEY },
    next: { revalidate: 60 }
  });
  const { data } = await res.json();

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {data.map(item => <ProjectCard key={item.id} {...item} />)}
    </div>
  );
}`,
};

const FLOATING_CHIPS = [
  { name: "Next.js 15 App Router", pos: "top-[-20px] left-[6%]", accent: "#4ADE80" },
  { name: "React 19 Server Actions", pos: "top-[-16px] right-[8%]", accent: "#38BDF8" },
  { name: "Zero-Migration SQL", pos: "bottom-[-18px] left-[10%]", accent: "#F43F5E" },
  { name: "Global Edge 300+ PoPs", pos: "bottom-[-16px] right-[14%]", accent: "#A855F7" },
];

export default function HeroVisual() {
  const cardRef = useRef<HTMLDivElement>(null);
  const [activeTab, setActiveTab] = useState<"json" | "nextjs">("json");
  const [isExecuting, setIsExecuting] = useState(false);
  const [copied, setCopied] = useState(false);
  const [currentLatency, setCurrentLatency] = useState(12);

  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    gsap.set(card, { transformPerspective: 1400 });

    const rotateX = gsap.quickTo(card, "rotationX", { duration: 0.6, ease: "power2.out" });
    const rotateY = gsap.quickTo(card, "rotationY", { duration: 0.6, ease: "power2.out" });

    const handleMove = (e: MouseEvent) => {
      const rect = card.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width - 0.5;
      const py = (e.clientY - rect.top) / rect.height - 0.5;
      rotateY(px * 12);
      rotateX(py * -12);
    };

    const handleLeave = () => {
      rotateX(0);
      rotateY(0);
    };

    card.addEventListener("mousemove", handleMove);
    card.addEventListener("mouseleave", handleLeave);

    return () => {
      card.removeEventListener("mousemove", handleMove);
      card.removeEventListener("mouseleave", handleLeave);
    };
  }, []);

  const handleCopy = () => {
    navigator.clipboard.writeText(CODE_DATA[activeTab]);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleExecute = () => {
    setIsExecuting(true);
    setTimeout(() => {
      setCurrentLatency(Math.floor(Math.random() * 5) + 11);
      setIsExecuting(false);
    }, 450);
  };

  return (
    <motion.div
      variants={visualEntrance}
      initial="hidden"
      animate="visible"
      className="relative mt-14 w-full max-w-4xl"
    >
      {/* Floating UI/UX Pro Max Glass Chips */}
      {FLOATING_CHIPS.map((chip, idx) => (
        <motion.div
          key={chip.name}
          animate={{ y: [0, -8, 0] }}
          transition={{
            repeat: Infinity,
            duration: 3.5 + idx * 0.6,
            ease: "easeInOut",
          }}
          className={`absolute ${chip.pos} z-30 hidden sm:inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#141610]/90 px-3.5 py-1.5 text-xs font-mono text-[#FFFBF4] shadow-[0_10px_30px_rgba(0,0,0,0.6)] backdrop-blur-xl`}
        >
          <span className="h-2 w-2 rounded-full animate-pulse" style={{ backgroundColor: chip.accent }} />
          <span>{chip.name}</span>
        </motion.div>
      ))}

      {/* Main 3D Glassmorphism Console Card */}
      <div
        ref={cardRef}
        className="group relative rounded-3xl border border-white/20 bg-[#0E100C]/95 shadow-[0_30px_100px_rgba(0,0,0,0.9)] backdrop-blur-2xl transition-all duration-500 hover:border-[#4ADE80]/50 hover:shadow-[0_40px_120px_rgba(74,222,128,0.15)] overflow-hidden text-left"
      >
        {/* Top Console Header Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-white/[0.02] px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-full bg-red-500/80 shadow-sm" />
              <span className="h-3 w-3 rounded-full bg-yellow-500/80 shadow-sm" />
              <span className="h-3 w-3 rounded-full bg-green-500/80 shadow-sm" />
            </div>
            <div className="flex items-center gap-2 ml-2 pl-3 border-l border-white/10">
              <Terminal className="h-4 w-4 text-[#4ADE80]" />
              <span className="font-mono text-xs text-white/70">
                firozkhan.site // edge-console-v2
              </span>
            </div>
          </div>

          {/* Interactive Format Tabs */}
          <div className="flex items-center gap-1 rounded-xl border border-white/10 bg-black/50 p-1">
            <button
              type="button"
              onClick={() => setActiveTab("json")}
              className={`rounded-lg px-3 py-1 text-xs font-mono transition-all cursor-pointer ${
                activeTab === "json"
                  ? "bg-[#4ADE80] text-[#0A0A0A] font-bold shadow-lg shadow-[#4ADE80]/20"
                  : "text-white/60 hover:text-white"
              }`}
            >
              API Response JSON
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("nextjs")}
              className={`rounded-lg px-3 py-1 text-xs font-mono transition-all cursor-pointer ${
                activeTab === "nextjs"
                  ? "bg-[#4ADE80] text-[#0A0A0A] font-bold shadow-lg shadow-[#4ADE80]/20"
                  : "text-white/60 hover:text-white"
              }`}
            >
              Next.js 15 Server
            </button>
          </div>

          {/* Actions: Test Run & Copy */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleExecute}
              disabled={isExecuting}
              className="flex items-center gap-1.5 rounded-xl border border-[#4ADE80]/40 bg-[#4ADE80]/15 px-3.5 py-1.5 text-xs font-mono font-bold text-[#4ADE80] transition-all hover:bg-[#4ADE80]/25 cursor-pointer disabled:opacity-50"
            >
              <Play className={`h-3 w-3 ${isExecuting ? "animate-spin text-[#4ADE80]" : "fill-current"}`} />
              <span>{isExecuting ? "Pinging..." : "Test Edge Run"}</span>
            </button>

            <button
              type="button"
              onClick={handleCopy}
              className="flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs text-white/80 transition-all hover:bg-white/10 hover:text-white cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#4ADE80]" />
                  <span className="text-[#4ADE80]">Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Copy</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Live Endpoint Bar */}
        <div className="flex items-center justify-between border-b border-white/10 bg-black/60 px-6 py-2.5 font-mono text-xs">
          <div className="flex items-center gap-2.5 text-white/90 overflow-hidden">
            <span className="rounded bg-[#4ADE80]/20 px-2 py-0.5 text-[10px] font-bold text-[#4ADE80]">
              GET
            </span>
            <span className="truncate text-white/80">https://projectapi.firozkhan.site/api/v1/projects</span>
          </div>
          <div className="flex items-center gap-4 shrink-0">
            <span className="flex items-center gap-1.5 text-[11px] text-[#4ADE80]">
              <span className="h-2 w-2 rounded-full bg-[#4ADE80] animate-ping" />
              HTTP/3 200 OK
            </span>
            <span className="text-[11px] font-mono text-white/50">{currentLatency}ms</span>
          </div>
        </div>

        {/* Code Output Sandbox */}
        <div className="p-6 overflow-x-auto bg-[#0A0C08]/95 max-h-[380px]">
          <pre className="font-mono text-xs sm:text-sm leading-relaxed text-[#FFFBF4]/90">
            <code>{CODE_DATA[activeTab]}</code>
          </pre>
        </div>

        {/* Bottom Status Footer */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-[#12140F]/80 px-6 py-3 text-xs font-mono text-white/60">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5 text-[#4ADE80]">
              <CheckCircle2 className="h-4 w-4" />
              Global Edge Cache: HIT (300+ PoPs)
            </span>
            <span className="hidden sm:inline text-white/40">|</span>
            <span className="hidden sm:inline text-white/70">Brotli Lossless</span>
          </div>
          <div className="flex items-center gap-2 text-[#4ADE80]">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Ready for Production Hydration</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
