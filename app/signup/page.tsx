"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function SignUpPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleSignUp = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Simulation delay — persist auth state then redirect
    setTimeout(() => {
      setLoading(false);
      localStorage.setItem("isLoggedIn", "true");
      router.push("/dashboard");
    }, 1200);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#F7F3EE] p-4 font-sans">
      <div className="w-full max-w-lg bg-white rounded-2xl shadow-xl p-10 border border-gray-100">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Left Column: Form */}
          <div>
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-[#ff8000] rounded-md flex items-center justify-center text-white font-bold text-lg">
                B
              </div>
              <span className="text-xl font-semibold text-gray-700">
                Blogger
              </span>
            </div>

            <h1 className="text-2xl font-bold text-gray-800 mb-2">
              Create Account
            </h1>
            <p className="text-gray-600 mb-6">Start your journey today</p>

            <form onSubmit={handleSignUp} className="space-y-4">
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="First name"
                  required
                  className="w-1/2 p-2.5 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#ff8000] outline-none"
                />
                <input
                  type="text"
                  placeholder="Last name"
                  className="w-1/2 p-2.5 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#ff8000] outline-none"
                />
              </div>

              <input
                type="email"
                placeholder="Your email address"
                required
                className="w-full p-2.5 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#ff8000] outline-none"
              />

              <div className="space-y-2">
                <input
                  type="password"
                  placeholder="Password"
                  required
                  className="w-full p-2.5 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#ff8000] outline-none"
                />
                <input
                  type="password"
                  placeholder="Confirm"
                  required
                  className="w-full p-2.5 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#ff8000] outline-none"
                />
                <p className="text-xs text-gray-500">
                  Use 8 or more characters with a mix of letters, numbers &
                  symbols
                </p>
              </div>

              <div className="flex justify-between items-center pt-6">
                <Link
                  href="/signin"
                  className="text-[#ff8000] font-semibold text-sm hover:underline"
                >
                  Sign in instead
                </Link>
                <button
                  disabled={loading}
                  className="bg-[#ff8000] text-white px-8 py-2 rounded-md font-bold hover:bg-[#e67300] transition-colors disabled:opacity-50"
                >
                  {loading ? "Creating..." : "Next"}
                </button>
              </div>
            </form>
          </div>

          {/* Right Column: Visual/Illustration */}
          <div className="hidden md:flex flex-col items-center justify-center text-center">
            <div className="w-40 h-40 bg-orange-50 rounded-full flex items-center justify-center mb-4">
              <svg
                className="w-24 h-24 text-[#ff8000]"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1.5"
                  d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                />
              </svg>
            </div>
            <p className="text-gray-600 font-medium italic">
              "Publish your passions, your way."
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
