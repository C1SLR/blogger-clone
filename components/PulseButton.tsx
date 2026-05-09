"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

type PulseButtonProps = {
  children: ReactNode;
  className?: string;
  disabled?: boolean;
  type?: "button" | "submit" | "reset";
  onClick?: () => void;
};

export default function PulseButton({
  children,
  className,
  disabled,
  type = "button",
  onClick,
}: PulseButtonProps) {
  return (
    <motion.button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={className}
      animate={{ scale: [1, 1.03, 1] }}
      transition={{ duration: 3, ease: "easeInOut", repeat: Infinity }}
    >
      {children}
    </motion.button>
  );
}
