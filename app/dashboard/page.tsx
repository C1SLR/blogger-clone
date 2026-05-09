"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Plus, FileText, Pencil, Trash2, Eye } from "lucide-react";
import { useRouter } from "next/navigation";

const API_BASE = process.env.NEXT_PUBLIC_API_URL;

interface Post {
  id: string;
  title: string;
  content: string;
  authorName: string;
  isEdited: boolean;
  createdAt: string;
  updatedAt: string;
}

export default function DashboardPage() {
  const router = useRouter();
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const fetchPosts = () => {
    fetch(`${API_BASE}/posts`)
      .then((res) => res.json())
      .then((data) => {
        // Show only posts by the logged-in user (static name match)
        if (Array.isArray(data)) {
          const myPosts = data.filter((p: Post) => p.authorName === "Umar Farooq");
          setPosts(myPosts);
        } else {
          setPosts([]);
        }
      })
      .catch(() => setPosts([]))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this post?")) return;
    setDeletingId(id);
    await fetch(`${API_BASE}/posts/${id}`, { method: "DELETE" });
    setDeletingId(null);
    fetchPosts();
  };

  const stripHtml = (html: string) =>
    html.replace(/<[^>]*>/g, "").slice(0, 120);

  return (
    <div className="flex flex-1 flex-col p-6 sm:p-8 min-h-[calc(100vh-3.5rem)]">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-zinc-900">My Posts</h1>
          <p className="text-sm text-zinc-500 mt-1">
            {loading ? "Loading…" : `${posts.length} post${posts.length !== 1 ? "s" : ""} published`}
          </p>
        </div>
        <Link
          href="/create-post"
          className="flex items-center gap-2 rounded-sm bg-[#ff8000] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#e67300]"
        >
          <Plus className="h-4 w-4" strokeWidth={2.5} />
          New Post
        </Link>
      </div>

      {/* Posts List */}
      {loading ? (
        <div className="flex flex-1 items-center justify-center">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-zinc-200 border-t-[#ff8000]" />
        </div>
      ) : posts.length === 0 ? (
        <div className="flex flex-1 flex-col items-center justify-center text-center">
          <div className="mb-6 flex h-40 w-40 items-center justify-center rounded-2xl border border-zinc-200 bg-white shadow-sm">
            <FileText className="h-20 w-20 text-zinc-200" strokeWidth={1} />
          </div>
          <h2 className="text-xl font-semibold text-zinc-900">No posts yet</h2>
          <p className="mt-2 text-sm text-zinc-500 max-w-xs">
            When you publish posts, they will show up here. Create your first post to get started.
          </p>
          <Link
            href="/create-post"
            className="mt-6 rounded-sm bg-[#ff8000] px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-[#e67300]"
          >
            Create your first post
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {posts.map((post) => (
            <div
              key={post.id}
              className="group bg-white rounded-xl border border-zinc-200 p-5 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h2 className="text-base font-semibold text-zinc-900 truncate">
                      {post.title}
                    </h2>
                    {post.isEdited && (
                      <span className="shrink-0 rounded bg-zinc-100 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-zinc-500">
                        Edited
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-zinc-500 line-clamp-2">
                    {stripHtml(post.content)}…
                  </p>
                  <p className="mt-2 text-xs text-zinc-400">
                    {post.isEdited
                      ? `Updated ${new Date(post.updatedAt).toLocaleDateString()}`
                      : `Published ${new Date(post.createdAt).toLocaleDateString()}`}
                  </p>
                </div>

                {/* Actions */}
                <div className="flex shrink-0 items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Link
                    href={`/posts/${post.id}`}
                    className="flex items-center gap-1 rounded-md px-3 py-1.5 text-xs font-semibold text-zinc-600 hover:bg-zinc-100 transition"
                    title="View"
                  >
                    <Eye className="h-3.5 w-3.5" />
                    View
                  </Link>
                  <Link
                    href={`/create-post?edit=${post.id}`}
                    className="flex items-center gap-1 rounded-md px-3 py-1.5 text-xs font-semibold text-blue-600 hover:bg-blue-50 transition"
                    title="Edit"
                  >
                    <Pencil className="h-3.5 w-3.5" />
                    Edit
                  </Link>
                  <button
                    onClick={() => handleDelete(post.id)}
                    disabled={deletingId === post.id}
                    className="flex items-center gap-1 rounded-md px-3 py-1.5 text-xs font-semibold text-red-600 hover:bg-red-50 transition disabled:opacity-50"
                    title="Delete"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    {deletingId === post.id ? "Deleting…" : "Delete"}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Floating New Post button */}
      <Link
        href="/create-post"
        className="fixed bottom-6 right-6 z-20 flex items-center gap-2 rounded-sm bg-[#ff8000] px-6 py-4 text-sm font-bold tracking-wide text-white shadow-lg shadow-[#ff8000]/40 transition hover:bg-[#e67300] sm:px-8 sm:py-5 sm:text-base"
      >
        <Plus className="h-5 w-5 sm:h-6 sm:w-6" strokeWidth={2.5} />
        NEW POST
      </Link>
    </div>
  );
}
