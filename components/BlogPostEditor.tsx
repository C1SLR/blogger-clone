"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

// This component is kept for backward compatibility.
// The full editor experience lives at /editor.
export default function BlogPostEditor() {
  const router = useRouter();

  useEffect(() => {
    router.replace("/create-post");
  }, [router]);

  return (
    <div className="flex min-h-[400px] items-center justify-center">
      <p className="text-zinc-500">Opening editor…</p>
    </div>
  );
}
