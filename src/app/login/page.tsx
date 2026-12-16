"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Lock,
  Mail,
  UserCheck,
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";

type RoleOption = "teacher" | "parent";

export default function LoginPage() {
  const [role, setRole] = useState<RoleOption>("teacher");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [status, setStatus] = useState<{
    type: "info" | "success" | "error";
    message: string;
  } | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const supabase = createClient();
  const isConfigured = supabase !== null;

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus(null);

    if (!supabase) {
      setStatus({
        type: "info",
        message: `Supabase is not configured yet (empty environment variables). Use the ${
          role === "teacher" ? "Teacher Portal" : "Parent Portal"
        } demo preview below.`,
      });
      return;
    }

    setSubmitting(true);
    try {
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) {
        setStatus({ type: "error", message: error.message });
      } else {
        setStatus({
          type: "success",
          message: "Signed in successfully. You can proceed to your portal.",
        });
      }
    } catch {
      setStatus({
        type: "error",
        message: "Unable to connect to authentication service.",
      });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="bg-[#f0f7ff] px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div className="mx-auto max-w-md">
        <div className="rounded-2xl border border-[#dbeafe] bg-white p-8 shadow-sm">
          <div className="flex items-center justify-between gap-2">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#13315c]">
                VRM Classes
              </p>
              <h1 className="mt-1 text-2xl font-bold text-[#0b1f3a]">
                Portal Sign In
              </h1>
            </div>
            <span className="rounded-full bg-[#dbeafe] px-3 py-1 text-xs font-semibold text-[#0b1f3a]">
              Demo data
            </span>
          </div>

          <p className="mt-2 text-sm text-[#334e68]">
            Sign in to the Coaching Management System as a teacher or parent.
          </p>

          {!isConfigured && (
            <div className="mt-5 flex items-start gap-3 rounded-xl border border-[#bae6fd] bg-[#f0f7ff] p-3.5 text-xs text-[#0b1f3a]">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#0284c7]" />
              <div>
                <p className="font-semibold">Offline / Demo Mode Active</p>
                <p className="mt-0.5 text-[#334e68]">
                  Supabase environment variables are empty. Add{" "}
                  <code className="rounded bg-white px-1 py-0.5 font-mono text-[11px]">
                    NEXT_PUBLIC_SUPABASE_URL
                  </code>{" "}
                  and{" "}
                  <code className="rounded bg-white px-1 py-0.5 font-mono text-[11px]">
                    NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY
                  </code>{" "}
                  in <code className="font-mono text-[11px]">.env.local</code> to
                  enable live login.
                </p>
              </div>
            </div>
          )}

          {/* Role Toggle */}
          <div className="mt-6 grid grid-cols-2 gap-2 rounded-xl bg-[#f0f7ff] p-1">
            <button
              type="button"
              onClick={() => setRole("teacher")}
              className={`rounded-lg px-3 py-2 text-sm font-semibold transition-colors ${
                role === "teacher"
                  ? "bg-[#0b1f3a] text-white shadow-sm"
                  : "text-[#13315c] hover:bg-white/70"
              }`}
            >
              Teacher
            </button>
            <button
              type="button"
              onClick={() => setRole("parent")}
              className={`rounded-lg px-3 py-2 text-sm font-semibold transition-colors ${
                role === "parent"
                  ? "bg-[#0b1f3a] text-white shadow-sm"
                  : "text-[#13315c] hover:bg-white/70"
              }`}
            >
              Parent
            </button>
          </div>

          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-[#0b1f3a]"
              >
                Email Address
              </label>
              <div className="relative mt-1.5">
                <Mail className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#486581]" />
                <input
                  id="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={
                    role === "teacher"
                      ? "teacher@vrmclasses.demo"
                      : "parent@vrmclasses.demo"
                  }
                  className="w-full rounded-xl border border-[#cbd5e1] bg-white py-2.5 pr-3.5 pl-10 text-sm text-[#0b1f3a] placeholder:text-[#94a3b8] focus:border-[#38bdf8] focus:outline-none focus:ring-2 focus:ring-[#bae6fd]"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="password"
                className="block text-sm font-medium text-[#0b1f3a]"
              >
                Password
              </label>
              <div className="relative mt-1.5">
                <Lock className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#486581]" />
                <input
                  id="password"
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full rounded-xl border border-[#cbd5e1] bg-white py-2.5 pr-3.5 pl-10 text-sm text-[#0b1f3a] placeholder:text-[#94a3b8] focus:border-[#38bdf8] focus:outline-none focus:ring-2 focus:ring-[#bae6fd]"
                />
              </div>
            </div>

            {status && (
              <div
                className={`flex items-start gap-2.5 rounded-xl p-3 text-xs font-medium ${
                  status.type === "error"
                    ? "bg-red-50 text-red-700"
                    : status.type === "success"
                      ? "bg-emerald-50 text-emerald-800"
                      : "bg-[#e0f2fe] text-[#0b1f3a]"
                }`}
              >
                {status.type === "success" ? (
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                ) : (
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                )}
                <span>{status.message}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#0b1f3a] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#13315c] disabled:opacity-60"
            >
              <UserCheck className="h-4 w-4 text-[#38bdf8]" />
              {submitting
                ? "Signing in..."
                : `Sign In as ${role === "teacher" ? "Teacher" : "Parent"}`}
            </button>
          </form>

          {/* Placeholder Portal Links */}
          <div className="mt-6 border-t border-[#e2e8f0] pt-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#486581]">
              Preview Portals (Demo data)
            </p>
            <div className="mt-3 grid grid-cols-2 gap-3">
              <Link
                href="/teacher"
                className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#dbeafe] bg-[#f0f7ff] px-3 py-2.5 text-xs font-semibold text-[#0b1f3a] transition-colors hover:bg-[#dbeafe]"
              >
                Teacher Portal
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                href="/parent"
                className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#dbeafe] bg-[#f0f7ff] px-3 py-2.5 text-xs font-semibold text-[#0b1f3a] transition-colors hover:bg-[#dbeafe]"
              >
                Parent Portal
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
