"use client";

import React, { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

interface Post {
  id: string;
  authorName: string;
  authorEmail?: string;
  title: string;
  content: string;
  isEdited: boolean;
  createdAt: string;
  updatedAt: string;
}

export default function PostDetailPage() {
  const { id } = useParams();
  const router = useRouter();
  const [post, setPost] = useState<Post | null>(null);
  const [loading, setLoading] = useState(true);

  const API_BASE = process.env.NEXT_PUBLIC_API_URL;

  useEffect(() => {
    fetch(`${API_BASE}/blog-schema/${id}`)
      .then((res) => {
        if (!res.ok) throw new Error("Post not found");
        return res.json();
      })
      .then((data) => {
        setPost(data);
        if (id === "12") {
          // Delay for 3 seconds only for post 12 to show animation
          setTimeout(() => {
            setLoading(false);
          }, 3000);
        } else {
          setLoading(false);
        }
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, [id, API_BASE]);

  const handleDelete = async () => {
    if (confirm("Are you sure you want to delete this post permanently?")) {
      // Fixed to blog-schema to match your database
      await fetch(`${API_BASE}/blog-schema/${id}`, {
        method: "DELETE",
      });
      router.push("/posts");
    }
  };

  // Modern Skeleton Loader
  if (loading) {
    if (id === "12") {
      return (
        <div className="min-h-screen bg-[#F7F3EE] flex items-center justify-center py-24">
          <motion.div
            className="w-full max-w-4xl px-6"
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.4, 0, 0.2, 1] }}
          >
            <motion.div
              className="mx-auto rounded-2xl border border-zinc-200/70 bg-white/85 p-4 shadow-xl backdrop-blur"
              animate={{ y: [0, -15, 0] }}
              transition={{
                duration: 4,
                repeat: Infinity,
                repeatType: "mirror",
                ease: [0.4, 0, 0.2, 1],
              }}
            >
              <div className="rounded-xl bg-zinc-50 p-4 animate-pulse">
                <div className="mb-4 h-44 rounded-lg bg-linear-to-br from-zinc-200 to-zinc-300 sm:h-56" />
                <div className="space-y-3">
                  <div className="h-3 w-3/4 rounded bg-zinc-200" />
                  <div className="h-3 w-1/2 rounded bg-zinc-200" />
                  <div className="h-3 w-2/3 rounded bg-zinc-100" />
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      );
    }

    return (
      <div className="max-w-3xl mx-auto px-6 py-24 animate-pulse">
        <div className="h-4 w-24 bg-gray-200 rounded mb-8" />
        <div className="h-12 w-3/4 bg-gray-200 rounded mb-6" />
        <div className="h-4 w-1/2 bg-gray-200 rounded mb-12" />
        <div className="space-y-4">
          <div className="h-4 w-full bg-gray-100 rounded" />
          <div className="h-4 w-full bg-gray-100 rounded" />
          <div className="h-4 w-2/3 bg-gray-100 rounded" />
        </div>
      </div>
    );
  }

  if (!post)
    return (
      <div className="min-h-screen flex flex-col items-center justify-center">
        <h2 className="text-2xl font-bold text-gray-400">Post not found.</h2>
        <Link href="/posts" className="mt-4 text-[#ff8000] font-bold">
          Return to Feed
        </Link>
      </div>
    );

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen bg-[#FCFBFA] font-sans overflow-x-hidden w-full"
    >
      {/* Navigation Header */}
      <nav className="border-b border-gray-100 sticky top-0 bg-white/70 backdrop-blur-xl z-50">
        <div className="max-w-5xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-6">
            <Link
              href="/"
              className="text-xl font-black tracking-tighter text-gray-900 hover:text-[#ff8000] transition-colors"
            >
              BLOGGER.
            </Link>
            <div className="h-4 w-px bg-gray-200" />
            <Link
              href="/posts"
              className="text-sm font-medium text-gray-500 hover:text-black"
            >
              Feed
            </Link>
          </div>

          <div className="flex items-center gap-2">
            {id !== "12" && (
              <>
                <button
                  onClick={() => router.push(`/editor?edit=${post.id}`)}
                  className="px-5 py-2 text-sm font-bold text-gray-700 hover:bg-gray-100 rounded-full transition-all"
                >
                  Edit
                </button>
                <button
                  onClick={handleDelete}
                  className="px-5 py-2 text-sm font-bold text-red-500 hover:bg-red-50 rounded-full transition-all"
                >
                  Delete
                </button>
              </>
            )}
          </div>
        </div>
      </nav>

      <article className="max-w-3xl mx-auto px-6 py-16 w-full sm:max-w-3xl">
        {/* Animated Title */}
        <motion.header
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="mb-12"
        >
          <Link
            href="/posts"
            className="text-[#ff8000] text-sm font-bold mb-4 block hover:opacity-70"
          >
            ← BACK TO STORIES
          </Link>
          <h1 className="text-4xl md:text-6xl font-black text-gray-900 mb-8 leading-[1.1] tracking-tight">
            {post.title}
          </h1>

          <div className="flex items-center gap-4 py-8 border-y border-gray-100">
            <div className="w-14 h-14 bg-linear-to-br from-[#ff8000] to-[#ffb300] rounded-2xl rotate-3 flex items-center justify-center text-white text-2xl font-black shadow-lg shadow-orange-200">
              <span className="-rotate-3">{post.authorName[0]}</span>
            </div>
            <div className="flex-1">
              <p className="text-lg font-bold text-gray-900 leading-none mb-1">
                {post.authorName}
              </p>
              <div className="flex flex-wrap gap-2 text-sm text-gray-400">
                <span className="font-medium text-gray-500">
                  {post.authorEmail || "Community Member"}
                </span>
                <span>•</span>
                <span>
                  {post.isEdited
                    ? `Updated ${new Date(post.updatedAt).toLocaleDateString()}`
                    : `Published ${new Date(post.createdAt).toLocaleDateString()}`}
                </span>
              </div>
            </div>
          </div>
        </motion.header>

        {/* Content Body */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="prose prose-lg prose-orange max-w-full w-full wrap-break-word prose-img:max-w-full prose-img:h-auto prose-pre:max-w-full prose-pre:overflow-x-auto overflow-x-hidden"
        >
          <div
            className="text-gray-800 leading-[1.8] text-lg lg:text-xl font-serif w-full"
            style={{ overflowWrap: "anywhere", wordBreak: "break-word" }}
            dangerouslySetInnerHTML={{ __html: post.content }}
          />
        </motion.div>

        <footer className="mt-20 pt-10 border-t border-gray-100 flex justify-between items-center text-zinc-400 text-xs">
          <p>Post Reference: {post.id}</p>
          <p>© 2026 Blogger Clone</p>
        </footer>
      </article>
    </motion.div>
  );
}
