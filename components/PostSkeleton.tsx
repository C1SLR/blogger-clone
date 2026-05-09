import React from "react";
import { Type, Image as ImageIcon, AlignLeft, Sparkles } from "lucide-react";

export default function PostSkeleton() {
  return (
    <section className="py-16 bg-[#FDFCFB]">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-black text-gray-900 mb-4">How to create your story</h2>
          <p className="text-gray-500">A quick guide to making your blog post stand out.</p>
        </div>

        <div className="relative rounded-3xl border-2 border-dashed border-zinc-200 bg-white/50 p-8 md:p-12">
          <div className="space-y-12">
            {/* Step 1: Title */}
            <div className="flex items-start gap-6">
              <div className="shrink-0 w-12 h-12 rounded-2xl bg-orange-100 flex items-center justify-center text-[#ff8000]">
                <Type size={24} />
              </div>
              <div className="flex-1 space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-bold uppercase tracking-wider text-orange-600">Step 1: The Title</span>
                  <div className="h-2 w-24 bg-zinc-100 rounded" />
                </div>
                <div className="h-10 w-full rounded-xl bg-zinc-50 border border-zinc-100 flex items-center px-4 text-zinc-300 text-lg font-bold italic">
                  Give your story a catchy title...
                </div>
              </div>
            </div>

            {/* Step 2: Image */}
            <div className="flex items-start gap-6">
              <div className="shrink-0 w-12 h-12 rounded-2xl bg-blue-100 flex items-center justify-center text-blue-600">
                <ImageIcon size={24} />
              </div>
              <div className="flex-1 space-y-3">
                <span className="text-sm font-bold uppercase tracking-wider text-blue-600">Step 2: Add Visuals</span>
                <div className="h-48 w-full rounded-2xl bg-zinc-50 border-2 border-dashed border-zinc-200 flex flex-col items-center justify-center text-zinc-400 gap-2">
                  <ImageIcon size={32} strokeWidth={1.5} />
                  <span className="text-sm font-medium">Insert a cover image to grab attention</span>
                </div>
              </div>
            </div>

            {/* Step 3: Content */}
            <div className="flex items-start gap-6">
              <div className="shrink-0 w-12 h-12 rounded-2xl bg-emerald-100 flex items-center justify-center text-emerald-600">
                <AlignLeft size={24} />
              </div>
              <div className="flex-1 space-y-3">
                <span className="text-sm font-bold uppercase tracking-wider text-emerald-600">Step 3: Write & Format</span>
                <div className="space-y-2">
                  <div className="h-4 w-full rounded bg-zinc-100" />
                  <div className="h-4 w-5/6 rounded bg-zinc-100" />
                  <div className="h-4 w-2/3 rounded bg-zinc-50" />
                </div>
                <p className="text-sm text-zinc-400 italic">Use bold, italics, and links to guide your readers.</p>
              </div>
            </div>
          </div>

          <div className="mt-12 pt-8 border-t border-zinc-100 flex flex-col items-center gap-6">
             <div className="flex items-center gap-2 text-[#ff8000] font-bold">
               <Sparkles size={20} />
               <span>Ready to start your journey?</span>
             </div>
             <p className="text-sm text-zinc-500 text-center max-w-sm">
               Your voice deserves to be heard. Click the button below to open the professional editor.
             </p>
          </div>
        </div>
      </div>
    </section>
  );
}
