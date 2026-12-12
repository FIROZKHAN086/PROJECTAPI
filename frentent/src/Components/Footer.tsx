"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import { Github01Icon, NewTwitterIcon } from "@hugeicons/core-free-icons";
import { Brackets,  Heart, ArrowRight, ArrowUpRight } from "@/src/Components/DynamicIcons";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollReveal, CharReveal } from "@/src/lib/animations";

gsap.registerPlugin(ScrollTrigger);

const typePhrases = [
  "Your ideas, shipped.",
  "Cool by default. Built for you.",
  "Show the world what you're building.",
];

const footerColumns = [
  {
    title: "Product",
    links: [
      { label: "Features", href: "/docs" },
      { label: "Pricing", href: "/docs" },
      { label: "Playground", href: "/dashboard" },
      { label: "Extensions", href: "/docs" },
    ],
  },
  {
    title: "Developers",
    links: [
      { label: "Documentation", href: "/docs" },
      { label: "API Reference", href: "/docs" },
      { label: "Status", href: "#status" },
      { label: "Changelog", href: "/docs" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/" },
      { label: "Contact", href: "/contact" },
      { label: "Privacy", href: "/cookie-policy" },
      { label: "Cookie Policy", href: "/cookie-policy" },
    ],
  },
];

const reveal = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0 },
};

export default function Footer() {
  const footerRef = useRef<HTMLElement | null>(null);
  const reduceMotion = useReducedMotion();

  const [display, setDisplay] = useState("");
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  const glowX = useMotionValue(200);
  const glowY = useMotionValue(120);
  const cardGlow = useMotionTemplate`radial-gradient(440px circle at ${glowX}px ${glowY}px, rgba(74,222,128,0.10), transparent 68%)`;

  const { scrollYProgress } = useScroll({
    target: footerRef,
    offset: ["start end", "end end"],
  });

  const ghostY = useSpring(useTransform(scrollYProgress, [0, 1], [56, -48]), {
    stiffness: 70,
    damping: 22,
  });
  const haloY = useTransform(scrollYProgress, [0, 1], [80, -60]);
  const haloScale = useTransform(scrollYProgress, [0, 1], [1, 1.18]);

  useEffect(() => {
    const phrase = typePhrases[phraseIndex];
    let timer: number | undefined;

    if (!deleting && display.length < phrase.length) {
      timer = window.setTimeout(
        () => setDisplay(phrase.slice(0, display.length + 1)),
        46
      );
    } else if (!deleting && display.length === phrase.length) {
      timer = window.setTimeout(() => setDeleting(true), 2000);
    } else if (deleting && display.length > 0) {
      timer = window.setTimeout(
        () => setDisplay(phrase.slice(0, display.length - 1)),
        22
      );
    } else {
      timer = window.setTimeout(() => {
        setDeleting(false);
        setPhraseIndex((phraseIndex + 1) % typePhrases.length);
      }, 60);
    }

    return () => window.clearTimeout(timer);
  }, [display, deleting, phraseIndex]);

  const handleCardMove = (event: React.MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    glowX.set(event.clientX - rect.left);
    glowY.set(event.clientY - rect.top);
  };

  return (
    <footer
      ref={footerRef}
      className="relative overflow-hidden border-t border-white/[0.06] bg-[#0A0A0A]"
    >
      <div className="pointer-events-none absolute inset-0 opacity-[0.04]">
        <div className="mx-auto h-full max-w-[1200px] px-6">
          <div className="grid h-full grid-cols-4">
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className="border-l border-white" />
            ))}
          </div>
        </div>
      </div>

      <motion.div
        style={reduceMotion ? undefined : { y: haloY, scale: haloScale }}
        className="pointer-events-none absolute inset-x-0 -bottom-32 h-[460px]"
      >
        <div className="absolute inset-0 bg-[radial-gradient(620px_320px_at_50%_100%,rgba(74,222,128,0.13),transparent_68%)]" />
      </motion.div>

      <div className="pointer-events-none absolute inset-x-0 top-0 h-px overflow-hidden">
        {reduceMotion ? (
          <div className="h-px w-1/2 bg-gradient-to-r from-transparent via-[#4ADE80]/60 to-transparent" />
        ) : (
          <motion.div
            className="h-px w-1/3 bg-gradient-to-r from-transparent via-[#4ADE80]/70 to-transparent"
            initial={{ x: "-120%" }}
            animate={{ x: "320%" }}
            transition={{ duration: 7, repeat: Infinity, ease: "linear" }}
          />
        )}
      </div>

      <div className="relative mx-auto max-w-[1200px] px-6 pb-10 pt-14 sm:pt-16">
        <motion.div
          initial={reduceMotion ? undefined : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          onMouseMove={handleCardMove}
          className="group relative overflow-hidden rounded-3xl border border-white/[0.08] bg-gradient-to-br from-[#141414] via-[#0F0F0F] to-[#0A0A0A] p-6 sm:p-8 lg:p-10"
        >
          <motion.div
            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            style={{ background: cardGlow }}
          />
          <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#4ADE80]/30 to-transparent" />
          <div className="pointer-events-none absolute -right-16 -top-20 size-56 rounded-full bg-[#3B82F6]/10 blur-3xl" />

          <div className="relative flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="min-w-0">
              <span className="font-mono text-[11px] uppercase tracking-[0.32em] text-[#4ADE80]/80">
                {"// built for builders"}
              </span>
              <div className="mt-3 flex min-h-[2.75rem] items-center gap-2.5 font-space-grotesk text-2xl font-semibold tracking-tight text-[#FFFBF4] sm:text-3xl lg:text-4xl">
                <span className="text-[#4ADE80]">$</span>
                <span className="min-w-0 break-words">
                  {display}
                  <motion.span
                    animate={reduceMotion ? undefined : { opacity: [1, 0, 1] }}
                    transition={{ repeat: Infinity, duration: 0.9 }}
                    className="ml-1 inline-block h-6 w-[3px] translate-y-0.5 bg-[#4ADE80] align-middle sm:h-7 lg:h-8"
                  />
                </span>
              </div>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-[#D8CFBC]">
                Join 10,000+ developers shipping with ProjectAPI — predictable
                APIs, fast responses, docs that answer.
              </p>
            </div>

            <div className="flex shrink-0 flex-col items-start gap-3 sm:flex-row sm:items-center">
              <Link
                href="/login?auth=signup"
                className="group/cta inline-flex h-11 items-center gap-2 rounded-xl bg-[#FBF7F4] px-5 text-sm font-semibold text-[#0A0A0A] transition-colors duration-200 hover:bg-[#FFFBF4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4ADE80]/50"
              >
                Start building
                <ArrowRight className="size-4 transition-transform duration-200 group-hover/cta:translate-x-0.5" />
              </Link>
              <Link
                href="/docs"
                className="group/docs inline-flex h-11 items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-5 text-sm font-medium text-[#D8CFBC] transition-colors duration-200 hover:border-white/20 hover:text-[#FFFBF4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4ADE80]/40"
              >
                Read the docs
                <ArrowUpRight className="size-4 text-[#4ADE80] transition-transform duration-200 group-hover/docs:-translate-y-0.5 group-hover/docs:translate-x-0.5" />
              </Link>
            </div>
          </div>
        </motion.div>

        <nav
          aria-label="Footer"
          className="mt-12 grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-3 lg:grid-cols-[1.4fr_1fr_1fr_1fr]"
        >
          <motion.div
            initial={reduceMotion ? undefined : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            className="col-span-2 flex flex-col gap-5 sm:col-span-3 lg:col-span-1"
          >
            <Link
              href="/"
              className="flex w-fit items-center gap-2.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4ADE80]/40"
            >
              <motion.span
                whileHover={reduceMotion ? undefined : { rotate: -8, scale: 1.04 }}
                transition={{ type: "spring", stiffness: 260, damping: 18 }}
                className="flex size-9 items-center justify-center rounded-xl border border-[#4ADE80]/25 bg-[#141414] text-[#4ADE80]"
              >
                <Brackets className="size-4" />
              </motion.span>
              <CharReveal
                text="ProjectAPI"
                className="font-space-grotesk text-base font-bold tracking-tight text-[#FFFBF4]"
              />
            </Link>
            <p className="max-w-[260px] text-sm leading-relaxed text-[#D8CFBC]">
              The platform that turns your ideas into products people remember —
              with an API for everything.
            </p>

            <div className="flex items-center gap-2.5">
              <motion.a
                href="https://github.com"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                whileHover={reduceMotion ? undefined : { y: -3 }}
                whileTap={reduceMotion ? undefined : { scale: 0.92 }}
                className="flex size-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-[#D8CFBC] transition-colors hover:border-[#4ADE80]/30 hover:text-[#FFFBF4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4ADE80]/40"
              >
                <HugeiconsIcon icon={Github01Icon} className="size-4" />
              </motion.a>
              <motion.a
                href="https://twitter.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Twitter"
                whileHover={reduceMotion ? undefined : { y: -3 }}
                whileTap={reduceMotion ? undefined : { scale: 0.92 }}
                className="flex size-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-[#D8CFBC] transition-colors hover:border-[#4ADE80]/30 hover:text-[#FFFBF4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4ADE80]/40"
              >
                <HugeiconsIcon icon={NewTwitterIcon} className="size-4" />
              </motion.a>
              <span
                id="status"
                className="ml-1 inline-flex items-center gap-1.5 rounded-full border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 text-[11px] text-[#8A8578]"
              >
                <motion.span
                  animate={
                    reduceMotion
                      ? undefined
                      : {
                          boxShadow: [
                            "0 0 0px rgba(74,222,128,0)",
                            "0 0 10px rgba(74,222,128,0.55)",
                            "0 0 0px rgba(74,222,128,0)",
                          ],
                        }
                  }
                  transition={{ duration: 2.4, repeat: Infinity }}
                  className="size-1.5 rounded-full bg-[#4ADE80]"
                />
                All systems cool
              </span>
            </div>
          </motion.div>

          {footerColumns.map((column, columnIndex) => (
            <motion.div
              key={column.title}
              initial={reduceMotion ? undefined : "hidden"}
              whileInView={reduceMotion ? undefined : "show"}
              viewport={{ once: true, margin: "-60px" }}
              variants={{
                hidden: { opacity: 0 },
                show: {
                  opacity: 1,
                  transition: { staggerChildren: 0.06, delayChildren: columnIndex * 0.05 },
                },
              }}
              className="flex flex-col gap-3.5"
            >
              <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8A8578]">
                {column.title}
              </h3>
              <ul className="flex flex-col gap-2.5">
                {column.links.map((link) => (
                  <motion.li key={link.label} variants={reveal}>
                    <Link
                      href={link.href}
                      className="group/link relative inline-flex items-center gap-1.5 rounded text-sm text-[#D8CFBC] transition-colors duration-200 hover:text-[#FFFBF4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4ADE80]/40"
                    >
                      <span className="relative">
                        {link.label}
                        <span className="pointer-events-none absolute -bottom-0.5 left-0 h-px w-full origin-left scale-x-0 bg-[#4ADE80]/60 transition-transform duration-300 group-hover/link:scale-x-100" />
                      </span>
                      <ArrowUpRight className="size-3 text-[#4ADE80] opacity-0 transition-all duration-200 group-hover/link:-translate-y-0.5 group-hover/link:opacity-100" />
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}
        </nav>

        <div className="pointer-events-none relative mt-14 select-none overflow-hidden" aria-hidden="true">
          <motion.div style={reduceMotion ? undefined : { y: ghostY }}>
            <span className="block bg-gradient-to-b from-[#FFFBF4]/[0.11] via-[#FFFBF4]/[0.05] to-transparent bg-clip-text text-center font-space-grotesk text-[clamp(3.25rem,13.5vw,10.5rem)] font-bold leading-[0.82] tracking-[-0.04em] text-transparent">
              ProjectAPI
            </span>
          </motion.div>
        </div>

        <motion.div
          initial={reduceMotion ? undefined : { opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-white/[0.06] pt-6 text-xs text-[#8A8578] sm:flex-row"
        >
          <p className="flex items-center gap-1.5">
            <motion.span
              animate={reduceMotion ? undefined : { scale: [1, 1.18, 1] }}
              transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }}
              className="inline-flex"
            >
              <Heart className="size-3.5 fill-[#4ADE80] text-[#4ADE80]" />
            </motion.span>
            Crafted with vision — © 2026{" "}
            <Link
              href="/"
              className="font-semibold text-[#FFFBF4] transition-colors hover:text-[#4ADE80] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4ADE80]/40"
            >
              ProjectAPI
            </Link>
          </p>
          <div className="flex items-center gap-5">
            <Link
              href="/"
              className="transition-colors hover:text-[#FFFBF4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4ADE80]/40"
            >
              Privacy
            </Link>
            <Link
              href="/"
              className="transition-colors hover:text-[#FFFBF4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4ADE80]/40"
            >
              Terms
            </Link>
            <a
              href="#status"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-[#FFFBF4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4ADE80]/40"
            >
              <span className="size-1.5 rounded-full bg-[#4ADE80]" />
              Status
            </a>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
