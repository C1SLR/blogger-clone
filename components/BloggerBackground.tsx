"use client";

import { motion } from "framer-motion";

type BlobProps = {
  className: string;
  duration: number;
  delay?: number;
};

function AnimatedBlob({ className, duration, delay = 0 }: BlobProps) {
  return (
    <motion.div
      className={className}
      animate={{
        x: [0, 24, -18, 0],
        y: [0, -22, 16, 0],
        scale: [1, 1.08, 0.96, 1],
      }}
      transition={{
        duration,
        delay,
        repeat: Infinity,
        repeatType: "mirror",
        ease: "easeInOut",
      }}
    />
  );
}

export default function BloggerBackground() {
  return (
    <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <AnimatedBlob
        className="absolute -left-20 top-8 h-80 w-80 rounded-full bg-[#ff8000]/30 blur-3xl sm:h-[28rem] sm:w-[28rem]"
        duration={14}
      />
      <AnimatedBlob
        className="absolute left-1/2 top-20 h-72 w-72 -translate-x-1/2 rounded-full bg-rose-200/45 blur-3xl sm:h-[26rem] sm:w-[26rem]"
        duration={17}
        delay={0.4}
      />
      <AnimatedBlob
        className="absolute -right-16 top-16 h-80 w-80 rounded-full bg-sky-200/45 blur-3xl sm:h-[30rem] sm:w-[30rem]"
        duration={19}
        delay={0.8}
      />
    </div>
  );
}
