"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

type AuthStep = "login" | "forgot-email" | "pin-code" | "new-password";

export default function SignInPage() {
  const router = useRouter();
  const [step, setStep] = useState<AuthStep>("login");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  // Simulation handlers
  const handleAction = (e: React.FormEvent, nextStep?: AuthStep) => {
    e.preventDefault();
    setLoading(true);

    // Artificial delay to make the simulation feel "real"
    setTimeout(() => {
      setLoading(false);
      if (nextStep) {
        setStep(nextStep);
      } else if (step === "new-password") {
        // Password reset finished — go back to login
        setStep("login");
      } else {
        // Login successful — persist auth state and redirect
        localStorage.setItem("isLoggedIn", "true");
        router.push("/dashboard");
      }
    }, 800);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#F7F3EE] p-4 font-sans">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
        {/* Blogger Logo Placeholder */}
        <div className="flex justify-center mb-6">
          <div className="w-12 h-12 bg-[#ff8000] rounded-lg flex items-center justify-center text-white font-bold text-2xl">
            B
          </div>
        </div>

        {/* 1. LOGIN STEP */}
        {step === "login" && (
          <form onSubmit={(e) => handleAction(e)} className="space-y-4">
            <h1 className="text-2xl font-bold text-center text-gray-800">
              Sign in
            </h1>
            <p className="text-center text-gray-500 mb-6">
              Use your Blogger Account
            </p>
            <input
              type="email"
              placeholder="Email or phone"
              required
              className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#ff8000] outline-none"
            />
            <input
              type="password"
              placeholder="Enter your password"
              required
              className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#ff8000] outline-none"
            />
            <button
              type="button"
              onClick={() => setStep("forgot-email")}
              className="text-[#ff8000] text-sm font-semibold hover:underline"
            >
              Forgot password?
            </button>
            <div className="flex justify-between items-center pt-4">
              <Link href="/signup" className="text-[#ff8000] font-semibold">
                Create account
              </Link>
              <button
                disabled={loading}
                className="bg-[#ff8000] text-white px-8 py-2 rounded-md font-bold hover:bg-[#e67300] transition-colors"
              >
                {loading ? "Wait..." : "Next"}
              </button>
            </div>
          </form>
        )}

        {/* 2. FORGOT EMAIL STEP */}
        {step === "forgot-email" && (
          <form
            onSubmit={(e) => handleAction(e, "pin-code")}
            className="space-y-4"
          >
            <h1 className="text-2xl font-bold text-center">Account recovery</h1>
            <p className="text-sm text-gray-600">
              Enter the email associated with your account.
            </p>
            <input
              type="email"
              placeholder="Recovery email"
              required
              onChange={(e) => setEmail(e.target.value)}
              className="w-full p-3 border border-gray-300 rounded-md outline-none"
            />
            <button className="w-full bg-[#ff8000] text-white py-2 rounded-md font-bold">
              Send Code
            </button>
          </form>
        )}

        {/* 3. PIN CODE STEP (6 Boxes) */}
        {step === "pin-code" && (
          <form
            onSubmit={(e) => handleAction(e, "new-password")}
            className="space-y-6 text-center"
          >
            <h1 className="text-2xl font-bold">Verify it's you</h1>
            <p className="text-sm text-gray-500">
              A 6-digit code was sent to your email.
            </p>
            <div className="flex justify-center gap-2">
              {[...Array(6)].map((_, i) => (
                <input
                  key={i}
                  type="text"
                  maxLength={1}
                  required
                  className="w-10 h-12 border-2 border-gray-200 rounded-lg text-center text-xl font-bold focus:border-[#ff8000] outline-none"
                  onChange={(e) => {
                    if (e.target.value && e.target.nextSibling) {
                      (e.target.nextSibling as HTMLInputElement).focus();
                    }
                  }}
                />
              ))}
            </div>
            <button className="w-full bg-[#ff8000] text-white py-2 rounded-md font-bold">
              Verify Code
            </button>
          </form>
        )}

        {/* 4. NEW PASSWORD STEP */}
        {step === "new-password" && (
          <form onSubmit={(e) => handleAction(e)} className="space-y-4">
            <h1 className="text-2xl font-bold text-center">Change Password</h1>
            <input
              type="password"
              placeholder="New password"
              required
              className="w-full p-3 border border-gray-300 rounded-md outline-none"
            />
            <input
              type="password"
              placeholder="Confirm password"
              required
              className="w-full p-3 border border-gray-300 rounded-md outline-none"
            />
            <button className="w-full bg-[#ff8000] text-white py-2 rounded-md font-bold">
              Reset Password
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
