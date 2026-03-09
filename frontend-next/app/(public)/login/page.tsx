"use client";

import { useAuth } from "@/components/providers/AuthProvider";
import { useRouter, useSearchParams } from "next/navigation";
import { Car, Eye, EyeOff } from "lucide-react";
import { Suspense, useState } from "react";

import { loginReal } from "@/lib/api";

function LoginPageContent() {
  const { login } = useAuth();
  const router = useRouter();
  const params = useSearchParams();
  const next = params.get("next");

  const [email, setEmail] = useState("admin@carbaazar.com");
  const [password, setPassword] = useState("admin123456Pp");
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const { token, user } = await loginReal({ email: email.trim(), password });
      login(user, token);

      const isDealer = ["DEALER_OWNER", "DEALER_MANAGER", "DEALER_SALES", "DEALER_VIEWER"].includes(user.role);
      const isAdmin = user.role === "ADMIN";
      const fallback = isAdmin ? "/admin" : (isDealer ? "/dashboard/inventory" : "/");

      const safeNext = next && next.startsWith("/") ? next : null;
      const nextAllowed = safeNext
        ? (safeNext.startsWith("/admin") ? isAdmin : safeNext.startsWith("/dashboard") ? (isDealer || isAdmin) : true)
        : false;

      router.replace(nextAllowed && safeNext ? safeNext : fallback);
    } catch (err: any) {
      setError(err.message || "Invalid email or password.");
    } finally {
      setLoading(false);
    }
  };

  const quickLogin = (emailStr: string, passStr: string) => {
    setEmail(emailStr);
    setPassword(passStr);
    setError("");
  };

  const inputCls =
    "w-full border border-gray-200 bg-white px-3 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-black focus:ring-1 focus:ring-black transition";

  return (
    <div
      className="relative flex min-h-screen items-center justify-center px-4"
      style={{
        backgroundImage:
          "linear-gradient(rgba(10, 10, 10, 0.4), rgba(10, 10, 10, 0.4)), url('/images/login-bg.png')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="absolute inset-0 bg-black/20 backdrop-blur-[1px]" />
      <div className="relative z-10 w-full max-w-md">
        {/* Logo */}
        <div className="mb-8 flex flex-col items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center bg-white/10 backdrop-blur-md border border-white/20">
            <Car className="h-6 w-6 text-white" />
          </div>
          <div className="text-center">
            <p className="text-xl font-black tracking-tight text-white">Car Baazar</p>
            <p className="text-sm text-white/70">Dealer Portal</p>
          </div>
        </div>

        <div className="border border-white/20 bg-white/92 p-8 shadow-2xl shadow-black/30 backdrop-blur-xl">
          <h1 className="mb-1 text-xl font-black text-gray-900">Sign in</h1>
          <p className="mb-6 text-sm text-gray-400">Enter your credentials to access the dashboard</p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-gray-500">
                Email or username
              </label>
              <input
                type="text"
                autoComplete="username"
                className={inputCls}
                placeholder="you@example.com or dealer username"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-gray-500">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPw ? "text" : "password"}
                  autoComplete="current-password"
                  className={`${inputCls} pr-10`}
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPw((v) => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-black transition-colors"
                >
                  {showPw ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            {error && (
              <p className="border border-red-100 bg-red-50 px-3 py-2 text-sm text-red-600">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="mt-2 w-full bg-black py-3 text-sm font-bold text-white hover:bg-zinc-800 transition-all disabled:opacity-50"
            >
              {loading ? "Signing in…" : "Sign in"}
            </button>
          </form>

        </div>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={<div className="flex min-h-screen items-center justify-center bg-gray-50 px-4 text-sm text-gray-500">Loading login...</div>}>
      <LoginPageContent />
    </Suspense>
  );
}
