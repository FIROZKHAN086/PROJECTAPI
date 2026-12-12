"use client";

import { motion, useReducedMotion } from "framer-motion";
import { container,item } from "@/src/Page/Hero/lib/variants";
import { Sparkles } from "@/src/Components/DynamicIcons";

export default function HeroBadge() {
  const shouldReduceMotion = useReducedMotion();

  


  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="visible"
      whileHover={shouldReduceMotion ? undefined : { y: -2 }}
      className="group relative inline-flex items-center gap-2.5 overflow-hidden rounded-full border border-[#FFFBF4]/15 bg-[#161712]/80 px-4 py-1.5 text-xs text-[#FFFBF4]/90 backdrop-blur-md shadow-lg transition-colors hover:border-[#4ADE80]/40"
    >
     
      {!shouldReduceMotion && (
        <motion.span
          aria-hidden
          className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-[#4ADE80]/15 to-transparent"
          initial={{ x: "-100%" }}
          animate={{ x: "100%" }}
          transition={{
            duration: 2.4,
            repeat: Infinity,
            repeatDelay: 3.5,
            ease: "easeInOut",
          }}
        />
      )}

   
      <motion.span
        variants={item}
        className="relative z-10 inline-flex items-center gap-1.5 rounded-full bg-[#4ADE80]/15 px-2 py-0.5 text-[10px] font-mono font-bold uppercase tracking-wider text-[#4ADE80]"
      >
        <span className="relative flex h-1.5 w-1.5">
          {!shouldReduceMotion && (
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#4ADE80] opacity-60" />
          )}
          <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#4ADE80]" />
        </span>
        All systems cool
      </motion.span>

     
      <motion.span
        variants={item}
        aria-hidden
        className="relative z-10 h-3 w-px bg-[#FFFBF4]/15"
      />

   
      <motion.span
        variants={item}
        className="relative z-10 inline-flex items-center gap-1.5 text-[#FFFBF4]/80"
      >
        <Sparkles className="h-3.5 w-3.5 text-[#4ADE80]" aria-hidden />
        <span>
          One Dashboard. One API.{" "}
          <span className="font-semibold text-[#FFFBF4]">Built for builders.</span>
        </span>
      </motion.span>
    </motion.div>
  );
}