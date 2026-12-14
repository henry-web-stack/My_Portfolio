import { ReactNode } from "react";
import { motion } from "framer-motion";

interface FadeInProps {
  children: ReactNode;
  delay?: number;
  direction?: "up" | "down" | "left" | "right" | "none";
  className?: string;
  duration?: number;
}

export function FadeIn({
  children,
  delay = 0,
  direction = "up",
  className = "",
  duration = 0.6,
}: FadeInProps) {
  const directionOffset = 30;
  
  const getInitialCoords = () => {
    switch (direction) {
      case "up": return { y: directionOffset, x: 0 };
      case "down": return { y: -directionOffset, x: 0 };
      case "left": return { x: directionOffset, y: 0 };
      case "right": return { x: -directionOffset, y: 0 };
      case "none": return { x: 0, y: 0 };
    }
  };

  const initial = {
    opacity: 0,
    ...getInitialCoords(),
  };

  return (
    <motion.div
      initial={initial}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration, delay, ease: [0.25, 0.1, 0.25, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerChildren({
  children,
  className = "",
  delayOrder = 0.1,
}: {
  children: ReactNode;
  className?: string;
  delayOrder?: number;
}) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: delayOrder,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className = "",
  direction = "up",
}: {
  children: ReactNode;
  className?: string;
  direction?: "up" | "down" | "left" | "right" | "none";
}) {
  const directionOffset = 30;
  
  const getInitialCoords = () => {
    switch (direction) {
      case "up": return { y: directionOffset, x: 0 };
      case "down": return { y: -directionOffset, x: 0 };
      case "left": return { x: directionOffset, y: 0 };
      case "right": return { x: -directionOffset, y: 0 };
      case "none": return { x: 0, y: 0 };
    }
  };

  const variants = {
    hidden: { opacity: 0, ...getInitialCoords() },
    visible: { opacity: 1, x: 0, y: 0, transition: { duration: 0.6, ease: [0.25, 0.1, 0.25, 1] } },
  };

  return (
    <motion.div variants={variants} className={className}>
      {children}
    </motion.div>
  );
}
