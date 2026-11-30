import React from "react";
import {
  motion,
  MotionConfig,
  useScroll,
  useSpring,
  type Variants,
} from "motion/react";

/*
  Shared motion tokens + primitives for the whole site.

  - One easing curve and a small duration scale keep every animation in the same rhythm.
  - MotionConfig reducedMotion="user" automatically drops transform animations
    (keeping gentle opacity fades) for visitors with "reduce motion" enabled.
  - Reveal wrappers animate a WRAPPER element, never the card itself, so the
    existing CSS :hover transforms on cards keep working (an inline transform
    left behind by motion would otherwise override them).
*/

export const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export const DURATION = {
  fast: 0.25,
  base: 0.5,
  slow: 0.8,
} as const;

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 32 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: DURATION.slow, ease: EASE_OUT },
  },
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: DURATION.slow, ease: EASE_OUT } },
};

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.92 },
  show: {
    opacity: 1,
    scale: 1,
    transition: { duration: DURATION.slow, ease: EASE_OUT },
  },
};

export const slideFromLeft: Variants = {
  hidden: { opacity: 0, x: -48 },
  show: {
    opacity: 1,
    x: 0,
    transition: { duration: DURATION.slow, ease: EASE_OUT },
  },
};

export const slideFromRight: Variants = {
  hidden: { opacity: 0, x: 48 },
  show: {
    opacity: 1,
    x: 0,
    transition: { duration: DURATION.slow, ease: EASE_OUT },
  },
};

const PRESETS = {
  fadeUp,
  fadeIn,
  scaleIn,
  left: slideFromLeft,
  right: slideFromRight,
};

export type RevealPreset = keyof typeof PRESETS;

/** A variant's own transition wins over the component prop, so delays are merged into the variant. */
function withDelay(variants: Variants, delay: number): Variants {
  if (!delay) return variants;
  const show = variants.show as { transition?: object };
  return {
    ...variants,
    show: { ...show, transition: { ...show.transition, delay } },
  } as Variants;
}

const VIEWPORT = { once: true, amount: 0.15, margin: "0px 0px -8% 0px" };

/* ───────────── Provider ───────────── */

export function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

/* ───────────── Single element reveal on scroll ───────────── */

interface RevealProps {
  children: React.ReactNode;
  preset?: RevealPreset;
  delay?: number;
  className?: string;
  style?: React.CSSProperties;
  /** Animate on mount instead of when scrolled into view (above-the-fold content). */
  onMount?: boolean;
}

export function Reveal({
  children,
  preset = "fadeUp",
  delay = 0,
  className,
  style,
  onMount = false,
}: RevealProps) {
  const trigger = onMount
    ? { animate: "show" as const }
    : { whileInView: "show" as const, viewport: VIEWPORT };

  return (
    <motion.div
      className={className}
      style={style}
      variants={withDelay(PRESETS[preset], delay)}
      initial="hidden"
      {...trigger}
    >
      {children}
    </motion.div>
  );
}

/* ───────────── Staggered group (grids / lists / hero copy) ───────────── */

interface RevealGroupProps {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  stagger?: number;
  delay?: number;
  onMount?: boolean;
}

export function RevealGroup({
  children,
  className,
  style,
  stagger = 0.08,
  delay = 0,
  onMount = false,
}: RevealGroupProps) {
  const trigger = onMount
    ? { animate: "show" as const }
    : { whileInView: "show" as const, viewport: VIEWPORT };

  return (
    <motion.div
      className={className}
      style={style}
      initial="hidden"
      variants={{
        hidden: {},
        show: { transition: { staggerChildren: stagger, delayChildren: delay } },
      }}
      {...trigger}
    >
      {children}
    </motion.div>
  );
}

interface RevealItemProps {
  children: React.ReactNode;
  preset?: RevealPreset;
  className?: string;
  style?: React.CSSProperties;
  /** Stretch the wrapped card to the full grid-cell height (equal-height cards). */
  fill?: boolean;
}

export function RevealItem({
  children,
  preset = "fadeUp",
  className,
  style,
  fill = false,
}: RevealItemProps) {
  const cls = [fill ? "motion-fill" : "", className ?? ""].join(" ").trim();
  return (
    <motion.div
      className={cls || undefined}
      style={style}
      variants={PRESETS[preset]}
    >
      {children}
    </motion.div>
  );
}

/* ───────────── Reading progress bar ───────────── */

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{
        scaleX,
        transformOrigin: "0% 50%",
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        height: 3,
        background:
          "linear-gradient(90deg, var(--color-clay), var(--color-teal))",
        zIndex: 1003,
        pointerEvents: "none",
      }}
    />
  );
}
