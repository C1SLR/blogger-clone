"use client";

import { motion } from "framer-motion";
import BloggerBackground from "@/components/BloggerBackground";
import Footer from "@/components/Footer";
import FeatureSection from "@/components/FeatureSection";
import Navbar from "@/components/Navbar";
import PulseButton from "@/components/PulseButton";
import PostOverview from "@/components/PostOverview";
import PostSkeleton from "@/components/PostSkeleton";
import Link from "next/link";


const materialEase: [number, number, number, number] = [0.4, 0, 0.2, 1];

const containerVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: materialEase,
    },
  },
};

export default function Home() {
  return (
    <div className="min-h-screen bg-[#F7F3EE] text-zinc-900">
      <Navbar />
      <main className="bg-[#F7F3EE]">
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
              Create a unique and beautiful blog easily. Turn your passion into
              a polished home on the web.
            </motion.p>
            <motion.div variants={itemVariants} className="mt-10">
              <Link href="/create-post">
                <motion.div
                  animate={{
                    boxShadow: [
                      "0 0 0 rgba(255,128,0,0.0)",
                      "0 12px 34px rgba(255,128,0,0.34)",
                      "0 0 0 rgba(255,128,0,0.0)",
                    ],
                  }}
                  transition={{
                    duration: 3.2,
                    repeat: Infinity,
                    ease: materialEase,
                  }}
                  className="rounded-sm"
                >
                  <PulseButton className="rounded-sm bg-[#ff8000] px-10 py-4 text-sm font-semibold tracking-wide text-white transition hover:bg-[#e67300] sm:text-base">
                    CREATE YOUR BLOG
                  </PulseButton>
                </motion.div>
              </Link>
            </motion.div>
          </motion.div>

          <motion.div
            className="relative z-10 mt-14 w-full max-w-4xl"
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.55, ease: materialEase }}
          >
            <motion.div
              className="mx-auto rounded-2xl border border-zinc-200/70 bg-white/85 p-4 shadow-xl backdrop-blur"
              animate={{ y: [0, -15, 0] }}
              transition={{
                duration: 4,
                repeat: Infinity,
                repeatType: "mirror",
                ease: materialEase,
              }}
            >
              <div className="rounded-xl bg-zinc-50 p-4">
                <div className="mb-4 h-44 rounded-lg bg-linear-to-br from-zinc-200 to-zinc-300 sm:h-56" />
                <div className="space-y-3">
                  <div className="h-3 w-3/4 rounded bg-zinc-200" />
                  <div className="h-3 w-1/2 rounded bg-zinc-200" />
                  <div className="h-3 w-2/3 rounded bg-zinc-100" />
                </div>
              </div>
            </motion.div>
          </motion.div>
        </section>

        <PostSkeleton />
        <PostOverview />

        <FeatureSection
          title="Choose the perfect design"
          description="Create a beautiful blog that fits your style. Choose from a selection of easy-to-use templates and tune colors, typography, and layout in minutes."
          orientation="text-left"
          visual={
            <div className="relative mx-auto w-full max-w-xl">
              <div className="absolute -right-8 top-10 h-56 w-56 rounded-[42%] bg-[#ff8000]/20 blur-xl sm:h-64 sm:w-64" />
              <div className="relative rounded-2xl border border-zinc-200 bg-white/95 p-4 shadow-md transition duration-300 hover:scale-105">
                <div className="rounded-xl bg-zinc-50 p-4 shadow-sm">
                  <div className="mb-3 h-24 rounded-lg bg-linear-to-br from-[#ffb570] to-[#ff8000]" />
                  <div className="space-y-2">
                    <div className="h-3 w-3/4 rounded bg-[#ff8000]/30" />
                    <div className="h-3 w-1/2 rounded bg-zinc-200" />
                  </div>
                </div>
                <div className="mt-4 grid grid-cols-3 gap-3">
                  <div className="h-20 rounded-lg bg-zinc-50 shadow-sm" />
                  <div className="h-20 rounded-lg bg-zinc-50 shadow-sm" />
                  <div className="h-20 rounded-lg bg-zinc-50 shadow-sm" />
                </div>
              </div>
            </div>
          }
        />

        <FeatureSection
          title="Get a free domain"
          description="Give your blog the perfect home. Start with a free `blogspot.com` address and connect a custom domain whenever you are ready."
          orientation="text-right"
          visual={
            <div className="relative mx-auto w-full max-w-xl">
              <motion.div
                className="absolute -left-10 top-6 h-60 w-60 rounded-[45%] bg-sky-200/40 blur-xl sm:h-72 sm:w-72"
                animate={{
                  x: [0, 10, -6, 0],
                  y: [0, -8, 6, 0],
                  scale: [1, 1.06, 0.98, 1],
                }}
                transition={{
                  duration: 9,
                  repeat: Infinity,
                  repeatType: "mirror",
                  ease: materialEase,
                }}
              />
              <div className="relative rounded-2xl border border-zinc-200 bg-white/95 p-6 shadow-md">
                <div className="rounded-lg border border-zinc-200 bg-white p-3">
                  <div className="flex items-center gap-3">
                    <div className="h-3 w-3 rounded-full bg-zinc-300" />
                    <div className="h-3 flex-1 rounded bg-zinc-100" />
                  </div>
                  <div className="mt-4 flex items-center gap-2 rounded-md border border-zinc-200 p-1.5">
                    <div className="flex-1 rounded px-3 py-2 text-left text-sm text-zinc-500">
                      findyourname.blogspot.com
                    </div>
                    <button className="rounded bg-zinc-900 px-4 py-2 text-xs font-semibold text-white">
                      Search
                    </button>
                  </div>
                </div>
                <div className="mt-4 rounded-lg border border-zinc-100 bg-zinc-50 p-4">
                  <div className="h-3 w-2/5 rounded bg-zinc-200" />
                  <div className="mt-3 h-3 w-4/5 rounded bg-zinc-100" />
                  <div className="mt-2 h-3 w-3/5 rounded bg-zinc-100" />
                </div>
              </div>
            </div>
          }
        />

        <FeatureSection
          title="Earn money"
          description="Get paid for your hard work with built-in monetization. Google AdSense can automatically display relevant ads so you can focus on writing."
          orientation="text-left"
          visual={
            <div className="relative mx-auto w-full max-w-xl">
              <div className="absolute -right-8 top-8 h-60 w-60 rounded-[42%] bg-emerald-200/40 blur-xl sm:h-72 sm:w-72" />
              <div className="relative rounded-2xl border border-zinc-200 bg-white/95 p-5 shadow-md">
                <div className="rounded-xl border border-zinc-200 bg-white p-4">
                  <div className="flex items-center justify-between">
                    <div className="h-3 w-24 rounded bg-zinc-200" />
                    <div className="rounded-full bg-[#ff8000]/15 px-3 py-1 text-xs font-medium text-[#ff8000]">
                      Google AdSense
                    </div>
                  </div>
                  <div className="mt-4 rounded-lg border border-zinc-100 bg-zinc-50 p-3">
                    <p className="text-xs font-medium text-zinc-500">
                      Earnings
                    </p>
                    <div className="mt-3 flex h-20 items-end gap-2 rounded bg-white px-2 pb-2">
                      <div className="w-4 rounded-t bg-emerald-300 h-4" />
                      <div className="w-4 rounded-t bg-emerald-400 h-6" />
                      <div className="w-4 rounded-t bg-emerald-400 h-8" />
                      <div className="w-4 rounded-t bg-emerald-500 h-10" />
                      <div className="w-4 rounded-t bg-emerald-500 h-12" />
                      <div className="w-4 rounded-t bg-emerald-500 h-14" />
                      <div className="w-4 rounded-t bg-emerald-600 h-16" />
                    </div>
                  </div>
                  <div className="mt-4 grid gap-3 sm:grid-cols-2">
                    <div className="h-20 rounded-lg border border-zinc-100 bg-zinc-50" />
                    <div className="h-20 rounded-lg border border-zinc-100 bg-zinc-50" />
                  </div>
                </div>
              </div>
            </div>
          }
        />
      </main>
      <Footer />
    </div>
  );
}
