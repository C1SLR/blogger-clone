"use client";

import TipTapImage from "@tiptap/extension-image";
import Placeholder from "@tiptap/extension-placeholder";
import { EditorContent, useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import {
  Bold,
  ImageIcon,
  Italic,
  Link2,
  ChevronLeft,
  Eye,
  EyeOff,
  Loader2,
  CheckCircle2,
  AlertCircle,
  Heading1,
  Heading2,
  List,
  ListOrdered,
  Quote,
  Save,
  Send,
} from "lucide-react";
import { useCallback, useEffect, useRef, useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

const API_BASE = process.env.NEXT_PUBLIC_API_URL;
const STATIC_AUTHOR = "Umar Farooq";
const STATIC_EMAIL = "umar.farooq@example.com";

const MAX_IMAGE_SIZE = 1 * 1024 * 1024;

function CreatePostContent({ editId }: { editId: string | null }) {
  const router = useRouter();

  const [title, setTitle] = useState("");
  const [editorReady, setEditorReady] = useState(false);
  const [isPreview, setIsPreview] = useState(false);
  const [status, setStatus] = useState<{
    type: string;
    message: string;
  } | null>(null);
  const [originalCreatedAt, setOriginalCreatedAt] = useState<string | null>(
    null,
  );
  const fileInputRef = useRef<HTMLInputElement>(null);

  const editor = useEditor({
    immediatelyRender: false,
    extensions: [
      StarterKit.configure({
        heading: { levels: [1, 2] },
      }),
      TipTapImage.configure({
        HTMLAttributes: {
          class: "max-w-full rounded-2xl my-8 shadow-lg border border-zinc-100 mx-auto block",
        },
      }),
      Placeholder.configure({
        placeholder: "Tell your story...",
      }),
    ],
    editorProps: {
      attributes: {
        class:
          "prose prose-lg prose-orange max-w-none focus:outline-none min-h-[400px] text-zinc-700 prose-p:leading-relaxed prose-headings:text-zinc-900",
      },
    },
  });

  // Load Post for Editing
  useEffect(() => {
    if (!editor) return;
    if (editId) {
      fetch(`${API_BASE}/blog-schema/${editId}`)
        .then((res) => res.json())
        .then((post) => {
          setTitle(post.title);
          editor.commands.setContent(post.content);
          setOriginalCreatedAt(post.createdAt);
          setEditorReady(true);
        })
        .catch(() => setEditorReady(true));
    } else {
      setEditorReady(true);
    }
  }, [editor, editId, API_BASE]);

  const handlePublish = async () => {
    if (!editor || !title.trim()) {
      setStatus({ type: "error", message: "Title is required" });
      return;
    }

    setStatus({ type: "loading", message: "Saving to cloud..." });

    try {
      const now = new Date().toISOString();
      const method = editId ? "PUT" : "POST";
      const url = editId
        ? `${API_BASE}/blog-schema/${editId}`
        : `${API_BASE}/blog-schema`;

      const response = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          authorName: STATIC_AUTHOR,
          authorEmail: STATIC_EMAIL,
          title: title.trim(),
          content: editor.getHTML(),
          isEdited: !!editId,
          createdAt: editId ? originalCreatedAt : now,
          updatedAt: now,
        }),
      });

      if (!response.ok) throw new Error();
      const saved = await response.json();
      setStatus({ type: "success", message: "Post Published!" });
      setTimeout(() => router.push(`/posts/${saved.id}`), 1500);
    } catch {
      setStatus({ type: "error", message: "Failed to save." });
    }
  };

  const addImage = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && file.size < MAX_IMAGE_SIZE) {
      const reader = new FileReader();
      reader.onload = () =>
        editor
          ?.chain()
          .focus()
          .setImage({ src: reader.result as string })
          .run();
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="min-h-screen bg-[#F7F3EE] text-zinc-900 pb-20">
      <AnimatePresence mode="wait">
        {status && (
          <motion.div
            key={status.message}
            initial={{ y: -50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -50, opacity: 0 }}
            className={`fixed top-24 left-1/2 -translate-x-1/2 z-9999 px-6 py-3 rounded-full shadow-2xl flex items-center gap-3 font-bold text-sm ${
              status.type === "success"
                ? "bg-emerald-500 text-white"
                : status.type === "error"
                ? "bg-rose-500 text-white"
                : "bg-zinc-900 text-white"
            }`}
          >
            {status.type === "loading" ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : status.type === "error" ? (
              <AlertCircle className="w-4 h-4" />
            ) : (
              <CheckCircle2 className="w-4 h-4" />
            )}
            {status.message}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Blogger Top Bar */}
      <header className="h-16 border-b border-zinc-200/60 sticky top-0 bg-white/80 backdrop-blur-md z-5000 flex items-center justify-between px-4 sm:px-8">
        <div className="flex items-center gap-4">
          <button
            onClick={() => router.back()}
            className="p-2 hover:bg-zinc-100 text-zinc-500 hover:text-zinc-900 rounded-full transition-colors flex items-center gap-2 text-sm font-medium"
          >
            <ChevronLeft className="w-5 h-5" />
            <span className="hidden sm:inline">Back</span>
          </button>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setIsPreview(!isPreview)}
            className={`flex items-center gap-2 px-4 py-2 text-sm font-semibold rounded-full transition-all ${
              isPreview 
                ? "bg-orange-100 text-[#ff8000]" 
                : "text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900"
            }`}
          >
            {isPreview ? (
              <EyeOff className="w-4 h-4" />
            ) : (
              <Eye className="w-4 h-4" />
            )}
            {isPreview ? "Edit" : "Preview"}
          </button>

          <button
            onClick={handlePublish}
            className="flex items-center gap-2 bg-[#ff8000] text-white px-6 py-2 rounded-full text-sm font-bold hover:bg-[#e67300] transition-all shadow-md shadow-orange-500/20 active:scale-95"
          >
            <Send className="w-4 h-4" />
            Publish
          </button>
        </div>
      </header>

      {/* Editor Toolbar (Only shows in Edit mode) */}
      {!isPreview && (
        <div className="sticky top-20 z-40 flex justify-center w-full px-4 pointer-events-none mt-4">
          <div className="bg-white border border-zinc-200/80 shadow-xl shadow-zinc-200/50 rounded-full py-1.5 px-3 flex flex-wrap items-center gap-1 pointer-events-auto">
            <ToolbarBtn
              onClick={() => editor?.chain().focus().toggleBold().run()}
              active={editor?.isActive("bold")}
              icon={<Bold className="w-4 h-4" />}
              label="Bold"
            />
            <ToolbarBtn
              onClick={() => editor?.chain().focus().toggleItalic().run()}
              active={editor?.isActive("italic")}
              icon={<Italic className="w-4 h-4" />}
              label="Italic"
            />
            <div className="w-px h-6 bg-zinc-200 mx-1" />
            <ToolbarBtn
              onClick={() =>
                editor?.chain().focus().toggleHeading({ level: 1 }).run()
              }
              active={editor?.isActive("heading", { level: 1 })}
              icon={<Heading1 className="w-4 h-4" />}
              label="Heading 1"
            />
            <ToolbarBtn
              onClick={() =>
                editor?.chain().focus().toggleHeading({ level: 2 }).run()
              }
              active={editor?.isActive("heading", { level: 2 })}
              icon={<Heading2 className="w-4 h-4" />}
              label="Heading 2"
            />
            <div className="w-px h-6 bg-zinc-200 mx-1" />
            <ToolbarBtn
              onClick={() => editor?.chain().focus().toggleBulletList().run()}
              active={editor?.isActive("bulletList")}
              icon={<List className="w-4 h-4" />}
              label="Bullet List"
            />
            <ToolbarBtn
              onClick={() => editor?.chain().focus().toggleOrderedList().run()}
              active={editor?.isActive("orderedList")}
              icon={<ListOrdered className="w-4 h-4" />}
              label="Numbered List"
            />
            <ToolbarBtn
              onClick={() => editor?.chain().focus().toggleBlockquote().run()}
              active={editor?.isActive("blockquote")}
              icon={<Quote className="w-4 h-4" />}
              label="Quote"
            />
            <div className="w-px h-6 bg-zinc-200 mx-1" />
            <ToolbarBtn
              onClick={() => fileInputRef.current?.click()}
              icon={<ImageIcon className="w-4 h-4" />}
              label="Add Image"
            />
            <input
              ref={fileInputRef}
              type="file"
              className="hidden"
              accept="image/*"
              onChange={addImage}
            />
          </div>
        </div>
      )}

      {/* Canvas Area */}
      <main className="max-w-4xl mx-auto mt-8 px-4 sm:px-6 relative z-10">
        <div className="bg-white rounded-3xl shadow-sm border border-zinc-200/60 p-6 sm:p-12 min-h-175 mb-20">
          {!isPreview ? (
            <div className="mb-8 border-b border-zinc-100 pb-6">
              <input
                type="text"
                placeholder="Give your post a title..."
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full text-4xl sm:text-5xl font-bold text-zinc-900 placeholder:text-zinc-300 outline-none bg-transparent"
              />
            </div>
          ) : (
            <h1 className="text-4xl sm:text-5xl font-bold mb-8 text-zinc-900 pb-6 border-b border-zinc-100">
              {title || "Untitled Story"}
            </h1>
          )}

          {isPreview ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="pb-20"
            >
              <div
                className="prose prose-lg prose-orange max-w-none prose-headings:text-zinc-900 prose-p:text-zinc-600 prose-a:text-[#ff8000]"
                dangerouslySetInnerHTML={{ __html: editor?.getHTML() || "" }}
              />
            </motion.div>
          ) : (
            <div className="pb-20">
              {!editorReady ? (
                <div className="flex flex-col items-center pt-20 text-zinc-400">
                  <Loader2 className="w-10 h-10 animate-spin mb-4" />
                  <p className="font-medium">Opening Editor...</p>
                </div>
              ) : (
                <EditorContent editor={editor} />
              )}
            </div>
          )}
        </div>
      </main>

      {/* Footer Meta */}
      <footer className="fixed bottom-0 w-full bg-white/80 backdrop-blur-md border-t border-zinc-200/60 px-6 py-3 flex justify-between text-[10px] uppercase tracking-widest text-zinc-400 font-bold z-50">
        <div>Author: {STATIC_AUTHOR}</div>
        <div className="flex items-center gap-2">
          <Save className="w-3 h-3" />
          Draft Saved Locally
        </div>
      </footer>
    </div>
  );
}

function CreatePostSearchParamsWrapper() {
  const searchParams = useSearchParams();
  const editId = searchParams.get("edit");

  return <CreatePostContent editId={editId} />;
}

export default function CreatePostPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#F7F3EE] flex items-center justify-center">
          <Loader2 className="w-10 h-10 animate-spin text-orange-500" />
        </div>
      }
    >
      <CreatePostSearchParamsWrapper />
    </Suspense>
  );
}

function ToolbarBtn({
  icon,
  onClick,
  active,
  label,
}: {
  icon: React.ReactNode;
  onClick: () => void;
  active?: boolean;
  label?: string;
}) {
  return (
    <motion.button
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      onClick={(e: React.MouseEvent) => {
        e.preventDefault();
        onClick();
      }}
      title={label}
      className={`p-2 rounded-lg relative flex items-center justify-center transition-colors duration-200 ${
        active
          ? "text-[#ff8000]"
          : "text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900"
      }`}
    >
      {/* Background highlight for active state */}
      <AnimatePresence>
        {active && (
          <motion.div
            className="absolute inset-0 bg-[#ff8000]/15 rounded-lg -z-10"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5 }}
            transition={{ type: "spring", bounce: 0.3 }}
          />
        )}
      </AnimatePresence>

      {/* Icon with slight bounce */}
      <motion.div
        animate={{ scale: active ? 1.15 : 1 }}
        transition={{ type: "spring", bounce: 0.5 }}
      >
        {icon}
      </motion.div>
    </motion.button>
  );
}
