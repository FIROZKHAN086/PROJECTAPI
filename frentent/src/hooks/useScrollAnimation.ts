import { useEffect, useRef, useState, RefObject } from 'react';
import { useScroll, useTransform, MotionValue } from 'framer-motion';

export interface ScrollAnimationConfig {
  threshold?: number;
  rootMargin?: string;
  triggerOnce?: boolean;
}

export const useScrollAnimation = (config: ScrollAnimationConfig = {}) => {
  const { threshold = 0.1, rootMargin = '0px', triggerOnce = false } = config;
  const [isInView, setIsInView] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          if (triggerOnce) {
            observer.unobserve(element);
          }
        } else if (!triggerOnce) {
          setIsInView(false);
        }
      },
      { threshold, rootMargin }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [threshold, rootMargin, triggerOnce]);

  return { ref, isInView };
};

export const useParallaxScroll = (speed: number = 0.5) => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref as RefObject<HTMLElement>,
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    offset: ['start end', 'end start'] as any
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, speed * 100]);
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);

  return { ref, y, opacity };
};

export const useSmoothScroll = () => {
  useEffect(() => {
    const handleWheel = (e: WheelEvent) => {
      e.preventDefault();
      const delta = e.deltaY;
      window.scrollBy({
        top: delta,
        behavior: 'smooth'
      });
    };

    window.addEventListener('wheel', handleWheel, { passive: false });
    return () => window.removeEventListener('wheel', handleWheel);
  }, []);
};

export interface ScrollProgressConfig {
  container?: RefObject<HTMLElement>;
  offset?: ["start start" | "start end" | "center center" | "end end" | "end start", "start start" | "start end" | "center center" | "end end" | "end start"];
}

export const useScrollProgress = (config: ScrollProgressConfig = {}) => {
  const { container, offset = ['start start', 'end end'] } = config;
  const targetRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: (container || targetRef) as RefObject<HTMLElement>,
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    offset: offset as any
  });

  return { ref: targetRef, scrollYProgress };
};

export const useRevealOnScroll = () => {
  const variants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
    }
  };

  return variants;
};

export const useStaggerChildren = (staggerDelay: number = 0.1) => {
  return {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: staggerDelay,
        delayChildren: 0.2
      }
    }
  };
};
