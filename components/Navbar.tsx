"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

const STATIC_USER_NAME = "Umar Farooq";

export default function Navbar() {
  const router = useRouter();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // Sync scroll effect
  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 50);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Read auth state from localStorage on mount
  useEffect(() => {
    const loggedIn = localStorage.getItem("isLoggedIn");
    setIsLoggedIn(!!loggedIn);
  }, []);

  // Listen for storage changes (so login/logout from other tabs or pages updates the navbar)
  useEffect(() => {
    const onStorage = () => {
      const loggedIn = localStorage.getItem("isLoggedIn");
      setIsLoggedIn(!!loggedIn);
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    setIsLoggedIn(false);
    router.push("/");
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "border-b border-zinc-200 bg-white/95 shadow-sm backdrop-blur"
          : "border-b border-transparent bg-transparent backdrop-blur-sm"
      }`}
    >
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-5 sm:px-8">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3">
          <div className="h-8 w-8 rounded bg-[#ff8000] flex items-center justify-center text-white font-bold text-sm">
            B
          </div>
          <span className="text-lg font-medium text-zinc-800">Blogger</span>
        </Link>

        {/* Right side */}
        <div className="flex items-center gap-2 sm:gap-3">
          {isLoggedIn ? (
            <>
              {/* User greeting */}
              <Link
                href="/dashboard/profile"
                className="hidden sm:inline text-sm font-medium text-zinc-700 hover:text-[#ff8000] transition-colors"
              >
                👋 {STATIC_USER_NAME}
              </Link>

              {/* Log Out button */}
              <button
                onClick={handleLogout}
                className="rounded-sm border border-zinc-300 px-3 py-2 text-xs font-semibold tracking-wide text-zinc-700 transition hover:border-red-400 hover:text-red-600 sm:px-5 sm:text-sm"
              >
                LOG OUT
              </button>
            </>
          ) : (
            <>
              {/* Sign In link */}
              <Link
                href="/signin"
                className="px-3 py-2 text-xs font-semibold tracking-wide text-zinc-700 transition hover:text-zinc-900 sm:text-sm"
              >
                SIGN IN
              </Link>

              {/* Create blog / Sign Up link */}
              <Link
                href="/create-post"
                className="rounded-sm border border-zinc-300 px-3 py-2 text-xs font-semibold tracking-wide text-zinc-700 transition hover:border-zinc-400 hover:text-zinc-900 sm:px-5 sm:text-sm"
              >
                CREATE YOUR BLOG
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
