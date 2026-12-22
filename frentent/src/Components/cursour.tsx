"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

export default function Cursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [hoverText, setHoverText] = useState("");

  useEffect(() => {
    // Check for touch devices or reduced motion
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isTouchDevice = window.matchMedia("(pointer: coarse)").matches;

    if (prefersReducedMotion || isTouchDevice) {
      return;
    }

    const cursor = cursorRef.current;
    const ring = ringRef.current;
    if (!cursor || !ring) return;

    // Initial positioning off-screen
    gsap.set([cursor, ring], { xPercent: -50, yPercent: -50, opacity: 0 });

    const pos = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const mouse = { x: pos.x, y: pos.y };

    // Fast spring for inner dot, smooth lag for outer ring
    const speed = 0.2;

    const onMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      gsap.to(cursor, { x: mouse.x, y: mouse.y, duration: 0.1, overwrite: "auto" });

      if (cursor.style.opacity === "0") {
        gsap.to([cursor, ring], { opacity: 1, duration: 0.3 });
      }
    };

    const render = () => {
      pos.x += (mouse.x - pos.x) * speed;
      pos.y += (mouse.y - pos.y) * speed;
      gsap.set(ring, { x: pos.x, y: pos.y });
    };

    gsap.ticker.add(render);
    window.addEventListener("mousemove", onMouseMove);

    // Event delegation for interactive elements
    const handleMouseOver = (e: MouseEvent) => {
      const target = (e.target as HTMLElement).closest(
        "button, a, input, textarea, [data-cursor], .interactive-hover"
      );

      if (target) {
        setIsHovered(true);
        const customText = (target as HTMLElement).getAttribute("data-cursor-text");
        if (customText) {
          setHoverText(customText);
        } else {
          setHoverText("");
        }
      }
    };

    const handleMouseOut = (e: MouseEvent) => {
      const target = (e.target as HTMLElement).closest(
        "button, a, input, textarea, [data-cursor], .interactive-hover"
      );

      if (target) {
        setIsHovered(false);
        setHoverText("");
      }
    };

    document.addEventListener("mouseover", handleMouseOver);
    document.addEventListener("mouseout", handleMouseOut);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseover", handleMouseOver);
      document.removeEventListener("mouseout", handleMouseOut);
      gsap.ticker.remove(render);
    };
  }, []);

  return (
    <>
      <style jsx global>{`
        body, a, button, input, textarea {
          cursor: auto;
        }
      `}</style>

      {/* Small Center Dot */}
      <div
        ref={cursorRef}
        className="pointer-events-none fixed top-0 left-0 z-9999 h-2.5 w-2.5 rounded-full bg-[#FFFBF4] shadow-[0_0_10px_rgba(255,255,255,0.8)] transition-transform duration-100 ease-out"
        style={{
          transform: isHovered ? "scale(0.5)" : "scale(1)",
        }}
      />

      {/* Smooth Outer Ring */}
      <div
        ref={ringRef}
        className={`pointer-events-none fixed top-0 left-0 z-9998 flex items-center justify-center rounded-full border border-[#FFFBF4]/40 bg-[#FFFBF4]/5 backdrop-blur-[2px] transition-[width,height,background-color,border-color] duration-300 ease-out ${
          isHovered
            ? "h-16 w-16 border-[#4ADE80] bg-[#4ADE80]/10 shadow-[0_0_25px_rgba(74,222,128,0.25)]"
            : "h-10 w-10"
        }`}
      >
        {hoverText && (
          <span className="font-mono text-[9px] font-bold tracking-wider text-[#4ADE80] uppercase animate-pulse">
            {hoverText}
          </span>
        )}
      </div>
    </>
  );
}
