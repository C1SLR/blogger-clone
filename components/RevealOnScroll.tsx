"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

type RevealOnScrollProps = {
  children: ReactNode;
  className?: string;
  variant?: "text" | "image";
};

export default function RevealOnScroll({
  children,
  className,
  variant = "text",
}: RevealOnScrollProps) {
  const isImage = variant === "image";

  return (
    <motion.div
      className={className}
      initial={isImage ? { opacity: 0, scale: 0.94 } : { opacity: 0, x: -40 }}
      whileInView={isImage ? { opacity: 1, scale: 1 } : { opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}
