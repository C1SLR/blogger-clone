"use client";

import { User, Mail, Shield, Bell, Globe, Camera } from "lucide-react";

export default function ProfilePage() {
  return (
    <div className="p-8 max-w-4xl">
      <h1 className="text-2xl font-bold text-zinc-900 mb-8">User Profile</h1>

      <div className="bg-white rounded-xl border border-zinc-200 shadow-sm overflow-hidden mb-8">
        <div className="h-32 bg-linear-to-r from-[#ff8000] to-[#ffb366]" />
        <div className="px-8 pb-8">
          <div className="relative -mt-12 mb-6 flex items-end justify-between">
            <div className="relative">
              <div className="h-24 w-24 rounded-full border-4 border-white bg-zinc-100 flex items-center justify-center overflow-hidden">
                <User className="h-12 w-12 text-zinc-300" />
              </div>
              <button className="absolute bottom-0 right-0 p-1.5 bg-white rounded-full border border-zinc-200 shadow-sm text-zinc-600 hover:text-[#ff8000]">
                <Camera className="h-4 w-4" />
              </button>
            </div>
            <button className="px-4 py-2 bg-zinc-900 text-white rounded-md text-sm font-semibold hover:bg-zinc-800 transition">
              Edit Profile
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div>
                <label className="block text-xs font-bold text-zinc-400 uppercase tracking-wider mb-2">
                  Display Name
                </label>
                <div className="flex items-center gap-3 p-3 bg-zinc-50 rounded-lg border border-zinc-100">
                  <User className="h-4 w-4 text-zinc-400" />
                  <span className="text-zinc-900 font-medium">Umar Farooq</span>
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-zinc-400 uppercase tracking-wider mb-2">
                  Email Address
                </label>
                <div className="flex items-center gap-3 p-3 bg-zinc-50 rounded-lg border border-zinc-100">
                  <Mail className="h-4 w-4 text-zinc-400" />
                  <span className="text-zinc-900 font-medium">
                    umar.farooq@example.com
                  </span>
                </div>
              </div>
            </div>
            <div className="space-y-6">
              <div>
                <label className="block text-xs font-bold text-zinc-400 uppercase tracking-wider mb-2">
                  Security
                </label>
                <div className="flex items-center justify-between p-3 bg-zinc-50 rounded-lg border border-zinc-100">
                  <div className="flex items-center gap-3">
                    <Shield className="h-4 w-4 text-zinc-400" />
                    <span className="text-zinc-900 font-medium">
                      Two-Factor Auth
                    </span>
                  </div>
                  <span className="text-xs text-zinc-400">Disabled</span>
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-zinc-400 uppercase tracking-wider mb-2">
                  Notifications
                </label>
                <div className="flex items-center justify-between p-3 bg-zinc-50 rounded-lg border border-zinc-100">
                  <div className="flex items-center gap-3">
                    <Bell className="h-4 w-4 text-zinc-400" />
                    <span className="text-zinc-900 font-medium">
                      Email Alerts
                    </span>
                  </div>
                  <div className="h-4 w-8 bg-[#ff8000] rounded-full relative">
                    <div className="absolute right-1 top-1 h-2 w-2 rounded-full bg-white shadow-sm" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-orange-50 p-6 rounded-xl border border-orange-100 flex items-center gap-4">
        <div className="p-3 bg-white rounded-lg shadow-sm">
          <Globe className="h-6 w-6 text-[#ff8000]" />
        </div>
        <div>
          <h3 className="font-semibold text-orange-900">Global Reach</h3>
          <p className="text-sm text-orange-800 opacity-80">
            Your profile is visible to millions of readers across the Blogger
            network.
          </p>
        </div>
      </div>
    </div>
  );
}
