"use client";

import {
  AnimatePresence,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type HTMLMotionProps,
  type Variants,
} from "framer-motion";
import { useEffect, useRef, useState, type ReactNode } from "react";

export const EASE_OUT = [0.22, 1, 0.36, 1] as const;
export const EASE_SMOOTH = [0.16, 1, 0.3, 1] as const;

const fadeUpBlur: Variants = {
  hidden: { opacity: 0, y: 28, filter: "blur(8px)" },
  visible: { opacity: 1, y: 0, filter: "blur(0px)" },
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

const fadeUpReduced: Variants = {
  hidden: { opacity: 1, y: 0, filter: "blur(0px)" },
  visible: { opacity: 1, y: 0, filter: "blur(0px)" },
};

const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.94, y: 16 },
  visible: { opacity: 1, scale: 1, y: 0 },
};

const slideInLeft: Variants = {
  hidden: { opacity: 0, x: -32 },
  visible: { opacity: 1, x: 0 },
};

const slideInRight: Variants = {
  hidden: { opacity: 0, x: 32 },
  visible: { opacity: 1, x: 0 },
};

const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1, delayChildren: 0.06 },
  },
};

const staggerFast: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.06, delayChildren: 0.04 },
  },
};

type RevealProps = HTMLMotionProps<"div"> & {
  children: ReactNode;
  delay?: number;
  y?: number;
  blur?: boolean;
};

export function Reveal({
  children,
  className,
  delay = 0,
  y = 24,
  blur = true,
  ...props
}: RevealProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={
        shouldReduceMotion
          ? { opacity: 1, y: 0, filter: "blur(0px)" }
          : { opacity: 0, y, filter: blur ? "blur(8px)" : "blur(0px)" }
      }
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{
        duration: shouldReduceMotion ? 0 : 0.7,
        ease: EASE_SMOOTH,
        delay: shouldReduceMotion ? 0 : delay,
      }}
      {...props}
    >
      {children}
    </motion.div>
  );
}

type RevealStaggerProps = HTMLMotionProps<"div"> & {
  children: ReactNode;
  fast?: boolean;
};

export function RevealStagger({
  children,
  className,
  fast = false,
  ...props
}: RevealStaggerProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      variants={
        shouldReduceMotion ? undefined : fast ? staggerFast : staggerContainer
      }
      {...props}
    >
      {children}
    </motion.div>
  );
}

type RevealItemProps = HTMLMotionProps<"div"> & {
  children: ReactNode;
  variant?: "fade" | "scale" | "left" | "right" | "blur";
};

export function RevealItem({
  children,
  className,
  variant = "blur",
  ...props
}: RevealItemProps) {
  const shouldReduceMotion = useReducedMotion();

  const variants = {
    fade: fadeUp,
    scale: scaleIn,
    left: slideInLeft,
    right: slideInRight,
    blur: fadeUpBlur,
  };

  return (
    <motion.div
      className={className}
      variants={shouldReduceMotion ? fadeUpReduced : variants[variant]}
      transition={{ duration: 0.65, ease: EASE_SMOOTH }}
      {...props}
    >
      {children}
    </motion.div>
  );
}

type HeroRevealProps = HTMLMotionProps<"div"> & {
  children: ReactNode;
  delay?: number;
};

export function HeroReveal({
  children,
  className,
  delay = 0,
  ...props
}: HeroRevealProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={
        shouldReduceMotion
          ? { opacity: 1, y: 0, filter: "blur(0px)" }
          : { opacity: 0, y: 32, filter: "blur(10px)" }
      }
      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      transition={{
        duration: shouldReduceMotion ? 0 : 0.85,
        ease: EASE_SMOOTH,
        delay: shouldReduceMotion ? 0 : delay,
      }}
      {...props}
    >
      {children}
    </motion.div>
  );
}

type TextRevealProps = {
  text: string;
  className?: string;
  delay?: number;
  as?: "h2" | "h3" | "h4" | "p";
};

const motionTags = {
  h2: motion.h2,
  h3: motion.h3,
  h4: motion.h4,
  p: motion.p,
};

export function TextReveal({
  text,
  className,
  delay = 0,
  as: Tag = "h2",
}: TextRevealProps) {
  const shouldReduceMotion = useReducedMotion();
  const words = text.split(" ");
  const MotionTag = motionTags[Tag];

  if (shouldReduceMotion) {
    const Plain = Tag;
    return <Plain className={className}>{text}</Plain>;
  }

  return (
    <MotionTag
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-60px" }}
      variants={staggerFast}
    >
      {words.map((word, i) => (
        <motion.span
          key={`${word}-${i}`}
          variants={{
            hidden: { opacity: 0, y: 20, filter: "blur(6px)" },
            visible: {
              opacity: 1,
              y: 0,
              filter: "blur(0px)",
              transition: {
                duration: 0.55,
                delay: delay + i * 0.035,
                ease: EASE_SMOOTH,
              },
            },
          }}
          className="inline-block mr-[0.28em] last:mr-0"
        >
          {word}
        </motion.span>
      ))}
    </MotionTag>
  );
}

type CountUpProps = {
  to: number;
  suffix?: string;
  className?: string;
  duration?: number;
};

export function CountUp({
  to,
  suffix = "",
  className,
  duration = 2,
}: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const shouldReduceMotion = useReducedMotion();
  const motionValue = useMotionValue(0);
  const spring = useSpring(motionValue, {
    duration: shouldReduceMotion ? 0 : duration * 1000,
    bounce: 0,
  });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (inView) {
      motionValue.set(to);
    }
  }, [inView, motionValue, to]);

  useEffect(() => {
    const unsubscribe = spring.on("change", (v) => {
      setDisplay(Math.round(v));
    });
    return unsubscribe;
  }, [spring]);

  return (
    <span ref={ref} className={className}>
      {shouldReduceMotion ? to : display}
      {suffix}
    </span>
  );
}

type RevealImageProps = HTMLMotionProps<"div"> & {
  children: ReactNode;
  delay?: number;
};

export function RevealImage({
  children,
  className,
  delay = 0,
  ...props
}: RevealImageProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      className={`overflow-hidden ${className ?? ""}`}
      initial={
        shouldReduceMotion
          ? { opacity: 1, scale: 1 }
          : { opacity: 0, scale: 1.08 }
      }
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{
        duration: shouldReduceMotion ? 0 : 0.9,
        ease: EASE_SMOOTH,
        delay: shouldReduceMotion ? 0 : delay,
      }}
      {...props}
    >
      <motion.div
        initial={shouldReduceMotion ? { scale: 1 } : { scale: 1.12 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{
          duration: shouldReduceMotion ? 0 : 1.1,
          ease: EASE_SMOOTH,
          delay: shouldReduceMotion ? 0 : delay + 0.1,
        }}
        className="relative h-full w-full"
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

type ParallaxImageProps = {
  children: ReactNode;
  className?: string;
};

export function ParallaxImage({ children, className }: ParallaxImageProps) {
  const ref = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1.05, 1.12]);

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div ref={ref} className={`absolute inset-0 ${className ?? ""}`}>
      <motion.div style={{ y, scale }} className="absolute inset-0">
        {children}
      </motion.div>
    </div>
  );
}

type FloatProps = HTMLMotionProps<"div"> & {
  children: ReactNode;
  duration?: number;
  distance?: number;
};

export function Float({
  children,
  className,
  duration = 5,
  distance = 10,
  ...props
}: FloatProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      animate={{ y: [0, -distance, 0] }}
      transition={{
        duration,
        repeat: Infinity,
        ease: "easeInOut",
      }}
      {...props}
    >
      {children}
    </motion.div>
  );
}

type SlideInProps = HTMLMotionProps<"div"> & {
  children: ReactNode;
  index?: number;
  direction?: "left" | "right" | "up";
};

export function SlideIn({
  children,
  className,
  index = 0,
  direction = "up",
  ...props
}: SlideInProps) {
  const shouldReduceMotion = useReducedMotion();
  const offset = {
    left: { x: -40, y: 0 },
    right: { x: 40, y: 0 },
    up: { x: 0, y: 32 },
  }[direction];

  return (
    <motion.div
      className={className}
      initial={
        shouldReduceMotion
          ? { opacity: 1, x: 0, y: 0, filter: "blur(0px)" }
          : {
              opacity: 0,
              ...offset,
              filter: "blur(6px)",
            }
      }
      animate={{ opacity: 1, x: 0, y: 0, filter: "blur(0px)" }}
      exit={
        shouldReduceMotion
          ? { opacity: 1 }
          : {
              opacity: 0,
              x: direction === "left" ? 40 : -40,
              filter: "blur(4px)",
            }
      }
      transition={{
        duration: 0.5,
        delay: index * 0.07,
        ease: EASE_SMOOTH,
      }}
      {...props}
    >
      {children}
    </motion.div>
  );
}

export { AnimatePresence, motion };

type FaqPanelProps = {
  isOpen: boolean;
  children: ReactNode;
};

export function FaqPanel({ isOpen, children }: FaqPanelProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return isOpen ? <div className="pb-8">{children}</div> : null;
  }

  return (
    <AnimatePresence initial={false}>
      {isOpen && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.4, ease: EASE_SMOOTH }}
          className="overflow-hidden"
        >
          <div className="pb-6 md:pb-8">{children}</div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

type RevealLineProps = {
  className?: string;
  delay?: number;
};

export function RevealLine({ className, delay = 0 }: RevealLineProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      className={`h-px bg-black/10 origin-left ${className ?? ""}`}
      initial={{ scaleX: shouldReduceMotion ? 1 : 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{
        duration: shouldReduceMotion ? 0 : 0.8,
        ease: EASE_SMOOTH,
        delay: shouldReduceMotion ? 0 : delay,
      }}
    />
  );
}

export function HeroStagger({
  children,
  className,
  fast = true,
  ...props
}: RevealStaggerProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial="hidden"
      animate="visible"
      variants={
        shouldReduceMotion ? undefined : fast ? staggerFast : staggerContainer
      }
      {...props}
    >
      {children}
    </motion.div>
  );
}

type HeaderRevealProps = HTMLMotionProps<"header"> & {
  children: ReactNode;
};

export function HeaderReveal({
  children,
  className,
  ...props
}: HeaderRevealProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.header
      className={className}
      initial={
        shouldReduceMotion
          ? { opacity: 1, y: 0 }
          : { opacity: 0, y: -16, filter: "blur(4px)" }
      }
      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      transition={{ duration: 0.7, ease: EASE_SMOOTH, delay: 0.1 }}
      {...props}
    >
      {children}
    </motion.header>
  );
}
