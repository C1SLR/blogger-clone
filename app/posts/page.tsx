"use client";

import React, { useState, useEffect } from "react";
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

export default function AllPostsPage() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const postsPerPage = 5;

  const API_BASE = process.env.NEXT_PUBLIC_API_URL;

  useEffect(() => {
    fetch(`${API_BASE}/blog-schema`)
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) {
          // Sorting by latest first
          const sorted = data.sort(
            (a, b) =>
              new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
          );
          setPosts(sorted);
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error("API Error:", err);
        setLoading(false);
      });
  }, [API_BASE]);

  const filteredPosts = posts.filter((post) =>
    post.title.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  const totalPages = Math.ceil(filteredPosts.length / postsPerPage);
  const currentPosts = filteredPosts.slice(
    (currentPage - 1) * postsPerPage,
    currentPage * postsPerPage,
  );

  return (
    <div className="min-h-screen bg-[#FDFCFB] font-sans">
      {/* Dynamic Navbar */}
      <nav className="border-b border-gray-100 sticky top-0 bg-white/80 backdrop-blur-xl z-50">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-8">
            <Link
              href="/"
              className="text-2xl font-black tracking-tighter text-gray-900"
            >
              BLOGGER<span className="text-[#ff8000]">.</span>
            </Link>
            <div className="hidden md:flex gap-6 text-sm font-bold uppercase tracking-widest text-gray-400">
              <Link href="/" className="hover:text-[#ff8000] transition-colors">
                Home
              </Link>
              <Link
                href="/posts"
                className="text-black border-b-2 border-[#ff8000]"
              >
                Feed
              </Link>
            </div>
          </div>
          <Link
            href="/create-post"
            className="bg-black text-white px-6 py-2 rounded-full text-sm font-bold hover:bg-[#ff8000] transition-all shadow-lg shadow-orange-100"
          >
            Write a Story
          </Link>
        </div>
      </nav>

      <main className="max-w-4xl mx-auto px-6 py-16">
        {/* Header Section */}
        <header className="mb-16 text-center md:text-left flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div>
            <h1 className="text-5xl font-black text-gray-900 tracking-tight mb-4">
              Community Feed
            </h1>
            <p className="text-gray-500 text-lg">
              Exploring {posts.length} stories from around the world.
            </p>
          </div>

          <div className="relative w-full md:w-80">
            <input
              type="text"
              placeholder="Search titles..."
              className="w-full bg-white p-4 pl-12 rounded-2xl border border-gray-200 focus:border-[#ff8000] focus:ring-4 focus:ring-orange-50 outline-none transition-all"
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setCurrentPage(1);
              }}
            />
            <span className="absolute left-4 top-4 opacity-30">🔍</span>
          </div>
        </header>

        {/* Posts Grid */}
        <div className="space-y-8">
          {loading ? (
            [...Array(3)].map((_, i) => (
              <div
                key={i}
                className="h-64 w-full bg-gray-100 animate-pulse rounded-3xl"
              />
            ))
          ) : (
            <AnimatePresence mode="wait">
              {currentPosts.length > 0 ? (
                currentPosts.map((post, index) => (
                  <motion.article
                    key={post.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="group bg-white p-2 rounded-[2.5rem] border border-gray-100 hover:border-orange-200 transition-all hover:shadow-2xl hover:shadow-orange-100/50"
                  >
                    <div className="p-8">
                      <div className="flex items-center gap-3 mb-6">
                        <div className="w-10 h-10 bg-orange-50 rounded-xl flex items-center justify-center text-[#ff8000] font-black group-hover:bg-[#ff8000] group-hover:text-white transition-colors">
                          {post.authorName[0]}
                        </div>
                        <div>
                          <p className="text-sm font-bold text-gray-900">
                            {post.authorName}
                          </p>
                          <p className="text-xs text-gray-400">
                            {new Date(post.createdAt).toLocaleDateString(
                              undefined,
                              {
                                month: "short",
                                day: "numeric",
                                year: "numeric",
                              },
                            )}
                          </p>
                        </div>
                        {post.isEdited && (
                          <span className="ml-auto text-[10px] font-black uppercase tracking-tighter bg-zinc-100 text-zinc-500 px-2 py-1 rounded-md">
                            Updated
                          </span>
                        )}
                      </div>

                      <Link href={`/posts/${post.id}`}>
                        <h2 className="text-3xl font-bold text-gray-900 mb-4 group-hover:text-[#ff8000] transition-colors leading-tight">
                          {post.title}
                        </h2>
                      </Link>

                      <div
                        className="text-gray-500 line-clamp-3 mb-8 leading-relaxed italic"
                        dangerouslySetInnerHTML={{
                          __html:
                            post.content
                              .replace(/<[^>]*>/g, "")
                              .substring(0, 200) + "...",
                        }}
                      />

                      <div className="flex justify-between items-center">
                        <Link
                          href={`/posts/${post.id}`}
                          className="inline-flex items-center gap-2 text-sm font-black uppercase tracking-widest text-gray-900 group-hover:gap-4 transition-all"
                        >
                          Read Story <span className="text-[#ff8000]">→</span>
                        </Link>

                        <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                          <span className="text-[10px] text-gray-300 font-mono">
                            #{post.id}
                          </span>
                        </div>
                      </div>
                    </div>
                  </motion.article>
                ))
              ) : (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-center py-32 bg-orange-50/30 rounded-[3rem] border-2 border-dashed border-orange-100"
                >
                  <p className="text-orange-300 text-5xl mb-4 text-center justify-center flex">
                    📭
                  </p>
                  <p className="text-gray-500 font-bold italic">
                    "Silence... no stories match your search."
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          )}
        </div>

        {/* Enhanced Pagination */}
        {totalPages > 1 && (
          <div className="flex justify-center items-center gap-2 mt-20">
            <button
              disabled={currentPage === 1}
              onClick={() => setCurrentPage((prev) => prev - 1)}
              className="w-12 h-12 flex items-center justify-center rounded-2xl bg-white border border-gray-100 disabled:opacity-20 hover:bg-gray-50 transition-all text-xl"
            >
              ‹
            </button>

            <div className="flex gap-2">
              {[...Array(totalPages)].map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentPage(i + 1)}
                  className={`w-12 h-12 rounded-2xl font-black transition-all ${
                    currentPage === i + 1
                      ? "bg-[#ff8000] text-white shadow-xl shadow-orange-200 scale-110"
                      : "bg-white text-gray-400 hover:text-black border border-gray-50"
                  }`}
                >
                  {i + 1}
                </button>
              ))}
            </div>

            <button
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage((prev) => prev + 1)}
              className="w-12 h-12 flex items-center justify-center rounded-2xl bg-white border border-gray-100 disabled:opacity-20 hover:bg-gray-50 transition-all text-xl"
            >
              ›
            </button>
          </div>
        )}
      </main>
    </div>
  );
}
