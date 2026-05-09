"use client";

import { Layout, Palette, Type, Image as ImageIcon, Save } from "lucide-react";

export default function DesignPage() {
  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-bold text-zinc-900">Blog Design</h1>
        <button className="flex items-center gap-2 bg-[#ff8000] text-white px-4 py-2 rounded-md font-semibold hover:bg-[#e67300] transition shadow-sm shadow-[#ff8000]/20">
          <Save className="h-4 w-4" />
          Save Changes
        </button>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          {/* Theme Preview */}
          <div className="bg-white rounded-xl border border-zinc-200 shadow-sm overflow-hidden">
            <div className="bg-zinc-100 p-4 border-b border-zinc-200 flex items-center gap-2">
              <div className="flex gap-1.5">
                <div className="h-3 w-3 rounded-full bg-red-400" />
                <div className="h-3 w-3 rounded-full bg-yellow-400" />
                <div className="h-3 w-3 rounded-full bg-green-400" />
              </div>
              <div className="bg-white rounded px-3 py-1 text-[10px] text-zinc-400 border border-zinc-200 w-full max-w-xs mx-auto text-center">
                yourblog.blogger.com
              </div>
            </div>
            <div className="p-12 bg-[#F7F3EE]">
              <div className="max-w-md mx-auto bg-white p-8 rounded shadow-lg">
                <div className="h-4 w-24 bg-[#ff8000] mb-4" />
                <div className="h-8 w-full bg-zinc-100 mb-6" />
                <div className="space-y-3">
                  <div className="h-3 w-full bg-zinc-50" />
                  <div className="h-3 w-full bg-zinc-50" />
                  <div className="h-3 w-3/4 bg-zinc-50" />
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-xl border border-zinc-200 shadow-sm">
              <div className="flex items-center gap-3 mb-4">
                <Palette className="h-5 w-5 text-[#ff8000]" />
                <h3 className="font-semibold text-zinc-900">Color Palette</h3>
              </div>
              <div className="flex gap-2">
                {['#ff8000', '#27272a', '#f4f4f5', '#ffffff'].map(color => (
                  <div key={color} className="h-10 w-10 rounded-md border border-zinc-200" style={{ backgroundColor: color }} />
                ))}
                <button className="h-10 w-10 rounded-md border-2 border-dashed border-zinc-200 flex items-center justify-center text-zinc-400">+</button>
              </div>
            </div>
            <div className="bg-white p-6 rounded-xl border border-zinc-200 shadow-sm">
              <div className="flex items-center gap-3 mb-4">
                <Type className="h-5 w-5 text-[#ff8000]" />
                <h3 className="font-semibold text-zinc-900">Typography</h3>
              </div>
              <select className="w-full p-2 bg-zinc-50 border border-zinc-200 rounded-md text-sm outline-none focus:border-[#ff8000]">
                <option>Inter (Default)</option>
                <option>Roboto</option>
                <option>Playfair Display</option>
                <option>Lora</option>
              </select>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white p-6 rounded-xl border border-zinc-200 shadow-sm">
            <h3 className="font-semibold text-zinc-900 mb-4">Sidebar Widgets</h3>
            <div className="space-y-3">
              {['Search Bar', 'About Me', 'Popular Posts', 'Newsletter'].map(widget => (
                <div key={widget} className="flex items-center justify-between p-3 bg-zinc-50 rounded-md border border-zinc-100 text-sm">
                  <span className="text-zinc-700">{widget}</span>
                  <div className="h-4 w-8 bg-zinc-200 rounded-full relative">
                    <div className="absolute left-1 top-1 h-2 w-2 rounded-full bg-white shadow-sm" />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-orange-50 p-6 rounded-xl border border-orange-100">
            <h3 className="font-semibold text-[#ff8000] mb-2">Pro Tip</h3>
            <p className="text-xs text-orange-800 leading-relaxed">
              Using a clean, minimalist layout with high-quality images can improve your read-through rate by up to 40%.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
