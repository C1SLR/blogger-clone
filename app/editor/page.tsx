"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import { useEffect, useState, Suspense } from "react";

function EditorContent_({ editId }: { editId: string | null }) {
  const router = useRouter();

  const [title, setTitle] = useState("");
  const [loading, setLoading] = useState(!!editId); // Only loading if editing

  const editor = useEditor({
    extensions: [StarterKit],
    content: "",
    immediatelyRender: false,
  });

  // 1. Load data if we are in "Edit Mode"
  useEffect(() => {
    if (editId && editor) {
      fetch(`${process.env.NEXT_PUBLIC_API_URL}/blog-schema/${editId}`)
        .then((res) => res.json())
        .then((data) => {
          setTitle(data.title);
          editor.commands.setContent(data.content);
          setLoading(false);
        })
        .catch((err) => {
          console.error("Failed to load post for editing", err);
          setLoading(false);
        });
    }
  }, [editId, editor]);

  const handlePublish = async () => {
    if (!editor) return;

    const isEditMode = !!editId;
    const url = isEditMode
      ? `${process.env.NEXT_PUBLIC_API_URL}/blog-schema/${editId}`
      : `${process.env.NEXT_PUBLIC_API_URL}/blog-schema`;

    const postData = {
      title: title,
      content: editor.getHTML(),
      authorName: "Global Admin",
      authorEmail: "admin@blogger.clone",
      isEdited: isEditMode, // Mark as edited if we are updating
      // Logic: If editing, keep old createdAt; if new, generate now
      updatedAt: new Date().toISOString(),
    };

    try {
      const response = await fetch(url, {
        method: isEditMode ? "PUT" : "POST", // Switch method based on mode
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(postData),
      });

      if (response.ok) {
        router.push(isEditMode ? `/posts/${editId}` : "/posts");
      }
    } catch (error) {
      console.error("Error saving:", error);
    }
  };

  if (loading)
    return <div className="p-10 text-center">Loading post data...</div>;

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">
        {editId ? "Edit Post" : "New Post"}
      </h1>

      <input
        className="w-full text-3xl font-bold border-none outline-none mb-4"
        type="text"
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <div className="border rounded-lg p-4 min-h-100 mb-4">
        <EditorContent editor={editor} />
      </div>

      <button
        onClick={handlePublish}
        className="bg-[#ff8000] text-white px-8 py-2 rounded-full font-bold hover:bg-orange-600 transition-colors"
      >
        {editId ? "Update Post" : "Publish Post"}
      </button>
    </div>
  );
}

function EditorSearchParamsWrapper() {
  const searchParams = useSearchParams();
  const editId = searchParams.get("edit");

  return <EditorContent_ editId={editId} />;
}

export default function EditorPage() {
  return (
    <Suspense
      fallback={
        <div className="p-10 text-center">
          <div className="inline-block animate-spin">⏳</div>
          <p className="mt-4">Loading editor...</p>
        </div>
      }
    >
      <EditorSearchParamsWrapper />
    </Suspense>
  );
}
