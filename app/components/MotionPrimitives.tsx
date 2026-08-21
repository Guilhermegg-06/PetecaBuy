"use client";

import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import type { PointerEvent, ReactNode } from "react";
import { useRef } from "react";

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  amount?: number;
};

export function Reveal({
  children,
  className,
  delay = 0,
  amount = 0.24,
}: RevealProps) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={reduceMotion ? false : { opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount }}
      transition={{
        duration: reduceMotion ? 0 : 0.72,
        delay: reduceMotion ? 0 : delay,
        ease: [0.16, 1, 0.3, 1],
      }}
    >
      {children}
    </motion.div>
  );
}

type ParallaxVisualProps = {
  children: ReactNode;
  className?: string;
};

export function ParallaxVisual({ children, className }: ParallaxVisualProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });
  const visualY = useTransform(scrollYProgress, [0, 1], [22, -22]);

  return (
    <motion.div
      ref={containerRef}
      className={className}
      style={{ y: reduceMotion ? 0 : visualY }}
      initial={reduceMotion ? false : { opacity: 0, scale: 0.965 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{
        duration: reduceMotion ? 0 : 1,
        delay: reduceMotion ? 0 : 0.18,
        ease: [0.16, 1, 0.3, 1],
      }}
    >
      {children}
    </motion.div>
  );
}

type TraceStoryProps = {
  children: ReactNode;
  className?: string;
};

export function TraceStory({ children, className }: TraceStoryProps) {
  const storyRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: storyRef,
    offset: ["start 78%", "end 35%"],
  });
  const progress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 28,
    mass: 0.25,
  });

  return (
    <div ref={storyRef} className={["trace-story", className].filter(Boolean).join(" ")}>
      <span className="trace-story__line" aria-hidden="true">
        <motion.span
          className="trace-story__progress"
          style={{ scaleY: reduceMotion ? 1 : progress }}
        />
      </span>
      {children}
    </div>
  );
}

type MagneticLinkProps = {
  href: string;
  children: ReactNode;
  className?: string;
  target?: "_blank";
  rel?: string;
  ariaLabel?: string;
};

export function MagneticLink({
  href,
  children,
  className,
  target,
  rel,
  ariaLabel,
}: MagneticLinkProps) {
  const reduceMotion = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 190, damping: 18, mass: 0.22 });
  const springY = useSpring(y, { stiffness: 190, damping: 18, mass: 0.22 });

  function handlePointerMove(event: PointerEvent<HTMLAnchorElement>) {
    if (reduceMotion || event.pointerType !== "mouse") return;

    const bounds = event.currentTarget.getBoundingClientRect();
    x.set((event.clientX - (bounds.left + bounds.width / 2)) * 0.13);
    y.set((event.clientY - (bounds.top + bounds.height / 2)) * 0.16);
  }

  function resetPosition() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.a
      href={href}
      className={className}
      target={target}
      rel={rel}
      aria-label={ariaLabel}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetPosition}
      onPointerCancel={resetPosition}
      style={reduceMotion ? undefined : { x: springX, y: springY }}
      whileTap={reduceMotion ? undefined : { scale: 0.98 }}
    >
      {children}
    </motion.a>
  );
}
