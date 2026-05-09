"use client";

import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";
import {
  BarChart2,
  ChevronLeft,
  ChevronRight,
  DollarSign,
  FileText,
  Home,
  Layout as LayoutIcon,
  MessageSquare,
  Search,
  User,
  LogOut,
} from "lucide-react";

const navItems = [
  { href: "/", label: "Home", icon: Home },
  { href: "/dashboard", label: "Posts", icon: FileText },
  { href: "/dashboard/stats", label: "Stats", icon: BarChart2 },
  { href: "/dashboard/comments", label: "Comments", icon: MessageSquare },
  { href: "/dashboard/earnings", label: "Earnings", icon: DollarSign },
  { href: "/dashboard/design", label: "Design", icon: LayoutIcon },
] as const;

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    router.push("/");
  };


  useEffect(() => {
    const loggedIn = localStorage.getItem("isLoggedIn");
    if (!loggedIn) {
      router.push("/signin");
    }
  }, [router]);

  return (
    <div className="flex min-h-screen bg-[#F7F3EE] text-zinc-900">
      {/* Sidebar */}
      <aside
        className={`sticky top-0 flex h-screen flex-col border-r border-zinc-200 bg-white transition-[width] duration-300 ease-out ${
          sidebarCollapsed ? "w-[72px]" : "w-56"
        }`}
      >
        <div className="flex h-14 shrink-0 items-center justify-between border-b border-zinc-100 px-3">
          {!sidebarCollapsed && (
            <span className="truncate pl-1 text-sm font-semibold text-zinc-800">Dashboard</span>
          )}
          <button
            type="button"
            onClick={() => setSidebarCollapsed((c) => !c)}
            className="ml-auto flex h-9 w-9 shrink-0 items-center justify-center rounded-md text-zinc-500 transition hover:bg-zinc-100 hover:text-zinc-800"
            aria-label={sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
          >
            {sidebarCollapsed ? (
              <ChevronRight className="h-5 w-5" />
            ) : (
              <ChevronLeft className="h-5 w-5" />
            )}
          </button>
        </div>
        <nav className="flex-1 space-y-1 p-2">
          {navItems.map(({ href, label, icon: Icon }) => {
            const isActive = pathname === href;
            return (
              <Link
                key={label}
                href={href}
                className={`flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium transition hover:bg-zinc-100 hover:text-zinc-900 ${
                  isActive ? "bg-zinc-100 text-zinc-900" : "text-zinc-600"
                }`}
                title={sidebarCollapsed ? label : undefined}
              >
                <Icon className={`h-5 w-5 shrink-0 ${isActive ? "text-[#ff8000]" : "text-zinc-500"}`} strokeWidth={1.75} />
                {!sidebarCollapsed && <span>{label}</span>}
              </Link>
            );
          })}
        </nav>

        {/* Sidebar Footer / Logout */}
        <div className="border-t border-zinc-100 p-2">
          <button
            onClick={handleLogout}
            className="flex w-full items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium text-zinc-600 transition hover:bg-red-50 hover:text-red-600"
            title={sidebarCollapsed ? "Log Out" : undefined}
          >
            <LogOut className="h-5 w-5 shrink-0" strokeWidth={1.75} />
            {!sidebarCollapsed && <span>Log Out</span>}
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="relative flex min-w-0 flex-1 flex-col">
        {/* Header */}
        <header className="sticky top-0 z-10 flex h-14 shrink-0 items-center gap-4 border-b border-zinc-200 bg-white px-4 sm:px-6">
          <div className="relative max-w-xl flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
            <input
              type="search"
              placeholder="Search..."
              className="w-full rounded-md border border-zinc-200 bg-zinc-50 py-2 pl-10 pr-3 text-sm text-zinc-900 outline-none transition placeholder:text-zinc-400 focus:border-zinc-300 focus:bg-white"
            />
          </div>
          <Link
            href="/dashboard/profile"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-zinc-200 bg-zinc-50 text-zinc-600 transition hover:border-zinc-300 hover:bg-white hover:text-zinc-900"
            aria-label="Account"
          >
            <User className="h-5 w-5" strokeWidth={1.75} />
          </Link>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
