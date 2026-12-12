"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowRight,
  ArrowUpRight,
  ShieldCheck,
  Cookie,
  FileText,
  Lock,
  Terminal,
  Check,
  Globe,
  Settings,
  Sparkles,
  ChevronRight,
  HelpCircle,
} from "@/src/Components/DynamicIcons";
import { cookieSections, type CookieSection } from "./lib/data";

gsap.registerPlugin(ScrollTrigger);

export default function CookiePolicyPage() {
  const [activeSection, setActiveSection] = useState<string>("introduction");
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  useEffect(() => {
    const handleScroll = () => {
      const sections = cookieSections.map((s) => document.getElementById(s.id));
      const scrollPosition = window.scrollY + 200;

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(cookieSections[i].id);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#07070B] text-[#FFFBF4] selection:bg-[#4ADE80]/30 selection:text-[#4ADE80]">
      {/* Background ambient glow */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 h-[500px] w-[900px] rounded-full bg-gradient-to-tr from-[#4ADE80]/10 via-[#3B82F6]/10 to-transparent blur-[120px]" />
        <div className="absolute top-[40%] -right-40 h-[400px] w-[400px] rounded-full bg-[#4ADE80]/5 blur-[100px]" />
      </div>

      <main ref={containerRef} className="relative z-10 pt-28 pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        {/* Breadcrumb / Header Kicker */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-2 mb-6 text-xs font-mono text-[#8A8578]"
        >
          <Link href="/" className="hover:text-[#4ADE80] transition-colors">
            Home
          </Link>
          <ChevronRight className="size-3 text-[#8A8578]/60" />
          <span className="text-[#D8CFBC]">Legal & Compliance</span>
          <ChevronRight className="size-3 text-[#8A8578]/60" />
          <span className="text-[#4ADE80]">Cookie Policy</span>
        </motion.div>

        {/* Title & Meta Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="relative rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.04] to-transparent p-6 sm:p-10 mb-12 overflow-hidden shadow-2xl backdrop-blur-xl"
        >
          <div className="absolute -right-16 -bottom-16 size-64 rounded-full bg-[#4ADE80]/10 blur-3xl pointer-events-none" />

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#4ADE80]/30 bg-[#4ADE80]/10 text-[#4ADE80] font-mono text-xs mb-4">
                <Cookie className="size-3.5" />
                <span>Transparent Tracking & Privacy</span>
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#FFFBF4] mb-4">
                Cookie Policy
              </h1>
              <p className="text-[#D8CFBC] text-sm sm:text-base leading-relaxed">
                Learn how ProjectAPI uses cookies, local storage, and similar technologies to secure your session, remember your preferences, and optimize your developer experience.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 shrink-0">
              <div className="rounded-xl border border-white/10 bg-white/[0.02] p-4 text-xs font-mono text-[#D8CFBC] flex flex-col justify-center">
                <span className="text-[#8A8578] block mb-1">Effective Date</span>
                <span className="text-[#FFFBF4] font-semibold">December 12, 2026</span>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/[0.02] p-4 text-xs font-mono text-[#D8CFBC] flex flex-col justify-center">
                <span className="text-[#8A8578] block mb-1">Version</span>
                <span className="text-[#4ADE80] font-semibold">2.4.0-stable</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Content Grid with Sticky Sidebar */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Navigation Sidebar */}
          <aside className="hidden lg:block lg:col-span-4 sticky top-28 rounded-2xl border border-white/10 bg-[#0D0D0D]/80 backdrop-blur-md p-6">
            <div className="flex items-center gap-2 font-mono text-xs text-[#8A8578] mb-4 uppercase tracking-wider">
              <Terminal className="size-3.5 text-[#4ADE80]" />
              <span>Table of Contents</span>
            </div>

            <nav className="space-y-1">
              {cookieSections.map((section) => {
                const isActive = activeSection === section.id;
                return (
                  <a
                    key={section.id}
                    href={`#${section.id}`}
                    className={`flex items-center justify-between w-full px-3 py-2.5 rounded-lg text-xs font-medium transition-all ${
                      isActive
                        ? "bg-[#4ADE80]/15 text-[#4ADE80] border border-[#4ADE80]/30 shadow-sm"
                        : "text-[#D8CFBC] hover:bg-white/5 hover:text-[#FFFBF4] border border-transparent"
                    }`}
                  >
                    <span className="truncate">{section.title}</span>
                    <ChevronRight
                      className={`size-3.5 transition-transform ${
                        isActive ? "text-[#4ADE80] translate-x-0.5" : "text-[#8A8578]/40"
                      }`}
                    />
                  </a>
                );
              })}
            </nav>

            <div className="mt-8 pt-6 border-t border-white/10 rounded-xl bg-white/[0.02] p-4">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#FFFBF4] mb-2">
                <ShieldCheck className="size-4 text-[#4ADE80]" />
                <span>Need Privacy Assistance?</span>
              </div>
              <p className="text-xs text-[#8A8578] mb-4">
                Have questions about data handling or wish to exercise privacy rights?
              </p>
              <Link
                href="/docs"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#4ADE80] hover:underline"
              >
                <span>Contact support team</span>
                <ArrowUpRight className="size-3" />
              </Link>
            </div>
          </aside>

          {/* Main Cookie Sections */}
          <div className="lg:col-span-8 space-y-8">
            {cookieSections.map((section, index) => (
              <motion.section
                key={section.id}
                id={section.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className="rounded-2xl border border-white/10 bg-[#0D0D0D]/90 backdrop-blur-md p-6 sm:p-8 relative overflow-hidden"
              >
                <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#4ADE80]/40 to-transparent opacity-50" />

                <div className="flex items-start justify-between gap-4 mb-4">
                  <div>
                    <span className="text-xs font-mono text-[#4ADE80] uppercase tracking-wider block mb-1">
                      Section {index + 1}
                    </span>
                    <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#FFFBF4]">
                      {section.title}
                    </h2>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      handleCopy(
                        section.id,
                        `${section.title}\n\n${section.content.join("\n\n")}`
                      )
                    }
                    className="flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1.5 text-xs font-mono text-[#D8CFBC] hover:border-white/20 hover:text-[#FFFBF4] transition-colors shrink-0"
                    title="Copy section content"
                  >
                    {copiedId === section.id ? (
                      <>
                        <Check className="size-3.5 text-[#4ADE80]" />
                        <span className="text-[#4ADE80]">Copied</span>
                      </>
                    ) : (
                      <>
                        <FileText className="size-3.5 text-[#8A8578]" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                <p className="text-xs sm:text-sm text-[#8A8578] font-mono mb-6 pb-4 border-b border-white/10">
                  {section.summary}
                </p>

                <div className="space-y-4 text-sm sm:text-base text-[#D8CFBC] leading-relaxed">
                  {section.content.map((paragraph, pIdx) => (
                    <p key={pIdx} className="relative pl-4 border-l-2 border-white/10 hover:border-[#4ADE80]/50 transition-colors">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </motion.section>
            ))}

            {/* Bottom Quick Help Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="rounded-2xl border border-[#4ADE80]/30 bg-gradient-to-r from-[#4ADE80]/10 via-[#0D0D0D] to-[#0D0D0D] p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6"
            >
              <div>
                <h3 className="text-lg font-bold text-[#FFFBF4] mb-1">
                  Ready to start building?
                </h3>
                <p className="text-xs sm:text-sm text-[#D8CFBC]">
                  Explore our developer dashboard and create secure API endpoints in seconds.
                </p>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                <Link
                  href="/dashboard"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#4ADE80] px-5 py-2.5 text-xs sm:text-sm font-bold text-[#07070B] hover:bg-[#3bc770] transition-all shadow-lg shadow-[#4ADE80]/20"
                >
                  <span>Open Playground</span>
                  <ArrowRight className="size-4" />
                </Link>
                <Link
                  href="/docs"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-5 py-2.5 text-xs sm:text-sm font-semibold text-[#FFFBF4] hover:bg-white/10 transition-all"
                >
                  <span>Documentation</span>
                  <ArrowUpRight className="size-4 text-[#8A8578]" />
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </main>
    </div>
  );
}
