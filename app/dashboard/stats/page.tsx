"use client";

import { BarChart3, TrendingUp, Users, Eye } from "lucide-react";

const stats = [
  { label: "Total Views", value: "12,450", change: "+12%", icon: Eye },
  { label: "Subscribers", value: "1,200", change: "+5%", icon: Users },
  { label: "Average Read Time", value: "3m 45s", change: "+2%", icon: BarChart3 },
  { label: "Engagement Rate", value: "8.4%", change: "+1.5%", icon: TrendingUp },
];

export default function StatsPage() {
  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold text-zinc-900 mb-8">Statistics</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-white p-6 rounded-xl border border-zinc-200 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div className="p-2 bg-orange-50 rounded-lg">
                <stat.icon className="h-6 w-6 text-[#ff8000]" />
              </div>
              <span className="text-xs font-medium text-green-600 bg-green-50 px-2 py-1 rounded-full">
                {stat.change}
              </span>
            </div>
            <p className="text-sm text-zinc-500 mb-1">{stat.label}</p>
            <p className="text-2xl font-bold text-zinc-900">{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="bg-white p-8 rounded-xl border border-zinc-200 shadow-sm h-96 flex items-center justify-center">
        <div className="text-center">
          <BarChart3 className="h-16 w-16 text-zinc-200 mx-auto mb-4" />
          <p className="text-zinc-500">View analytics chart will be displayed here</p>
        </div>
      </div>
    </div>
  );
}
