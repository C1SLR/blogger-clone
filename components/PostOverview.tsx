"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";

interface Post {
  id: string;
  title: string;
  authorName: string;
  content: string;
  createdAt: string;
}

export default function PostOverview() {
  const [latestPosts, setLatestPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Pointed to /blog-schema and added validation
    fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/blog-schema?page=1&limit=3&sortBy=createdAt&order=desc`,
    )
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch");
        return res.json();
      })
      .then((data) => {
        // Validation: Ensure data is an array before setting state
        if (Array.isArray(data)) {
          setLatestPosts(data);
        } else {
          console.error("API did not return an array:", data);
          setLatestPosts([]);
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching overview:", err);
        setLatestPosts([]); // Prevent .map error on failure
        setLoading(false);
      });
  }, []);

  // Use optional chaining for the length check just in case
  if (!loading && (!latestPosts || latestPosts.length === 0)) return null;

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-3xl font-black text-gray-900 tracking-tight">
              Recent Stories
            </h2>
            <p className="text-gray-500 mt-2">
              Check out what the community is writing about.
            </p>
          </div>
          <Link
            href="/posts"
            className="text-[#ff8000] font-bold hover:underline"
          >
            View All Posts →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {loading
            ? [1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="animate-pulse bg-zinc-50 rounded-3xl p-8 border border-zinc-100 h-64"
                >
                  <div className="h-2 w-16 bg-zinc-200 rounded mb-4" />
                  <div className="h-6 w-3/4 bg-zinc-200 rounded mb-4" />
                  <div className="h-4 w-1/2 bg-zinc-200 rounded" />
                </div>
              ))
            : // Added optional chaining here for safety
              latestPosts?.map((post) => (
                <Link
                  key={post.id}
                  href={`/posts/${post.id}`}
                  className="group flex flex-col h-full bg-[#FBF9F7] rounded-3xl p-8 transition-all hover:bg-[#ff8000] hover:-translate-y-2 border border-gray-100"
                >
                  <span className="text-xs font-bold text-[#ff8000] group-hover:text-white/80 mb-4 uppercase tracking-widest">
                    Latest News
                  </span>

                  <h3 className="text-2xl font-bold text-gray-900 group-hover:text-white mb-4 line-clamp-2">
                    {post.title}
                  </h3>

                  <div className="text-gray-500 group-hover:text-white/90 text-sm line-clamp-3 mb-8">
                    {post.content?.replace(/<[^>]*>/g, "").substring(0, 150)}...
                  </div>

                  <div className="mt-auto flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center font-bold text-[#ff8000]">
                      {post.authorName ? post.authorName[0] : "U"}
                    </div>
                    <div className="text-sm">
                      <p className="font-bold text-gray-800 group-hover:text-white">
                        {post.authorName || "Anonymous"}
                      </p>
                      <p className="text-gray-400 group-hover:text-white/70">
                        {post.createdAt
                          ? new Date(post.createdAt).toLocaleDateString()
                          : "Recently"}
                      </p>
                    </div>
                  </div>
                </Link>
              ))}
        </div>
      </div>
    </section>
  );
}
