"use client";

import { motion } from "framer-motion";
import BloggerBackground from "@/components/BloggerBackground";
import PulseButton from "@/components/PulseButton";

const premiumEaseOut: [number, number, number, number] = [0.16, 1, 0.3, 1];

const containerVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 34 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: premiumEaseOut,
    },
  },
};

export default function HeroSection() {
  return (
    <section className="relative isolate mx-auto flex w-full max-w-6xl flex-col items-center overflow-hidden px-5 pb-24 pt-20 text-center sm:px-8 sm:pt-28">
      <BloggerBackground />

      <motion.div
        className="relative z-10 flex w-full flex-col items-center"
        variants={containerVariants}
        initial="hidden"
        animate="show"
      >
        <motion.h1
          variants={itemVariants}
          className="max-w-4xl text-balance text-5xl font-medium tracking-tight text-zinc-900 sm:text-6xl md:text-7xl"
        >
          Publish your passions, your way
        </motion.h1>

        <motion.p
          variants={itemVariants}
          className="mt-8 max-w-2xl text-lg leading-8 text-zinc-600 sm:text-xl"
        >
          Create a unique and beautiful blog easily. Turn your passion into a polished home on the
          web.
        </motion.p>

        <motion.div variants={itemVariants} className="mt-10">
          <PulseButton className="rounded-sm bg-[#ff8000] px-10 py-4 text-sm font-semibold tracking-wide text-white transition hover:bg-[#e67300] sm:text-base">
            CREATE YOUR BLOG
          </PulseButton>
        </motion.div>
      </motion.div>

      <motion.div
        className="relative z-10 mt-14 w-full max-w-4xl"
        initial={{ opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.55, ease: premiumEaseOut }}
      >
        <motion.div
          className="mx-auto rounded-2xl border border-zinc-200/70 bg-white/85 p-4 shadow-xl backdrop-blur"
          animate={{ y: [0, -10, 0] }}
          transition={{
            duration: 5.2,
            repeat: Infinity,
            repeatType: "mirror",
            ease: "easeInOut",
          }}
        >
          <div className="rounded-xl bg-zinc-50 p-4">
            <div className="mb-4 h-44 rounded-lg bg-gradient-to-br from-zinc-200 to-zinc-300 sm:h-56" />
            <div className="space-y-3">
              <div className="h-3 w-3/4 rounded bg-zinc-200" />
              <div className="h-3 w-1/2 rounded bg-zinc-200" />
              <div className="h-3 w-2/3 rounded bg-zinc-100" />
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
