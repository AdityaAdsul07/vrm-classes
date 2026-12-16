import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  BookOpen,
  CalendarCheck,
  CreditCard,
  ShieldCheck,
  Users,
} from "lucide-react";

const features = [
  {
    title: "Batch & Schedule Management",
    description:
      "Organize classroom batches, subject timetables, and faculty allocations from one structured workspace.",
    icon: BookOpen,
  },
  {
    title: "Daily Attendance Tracking",
    description:
      "Mark student attendance in seconds and keep parents informed automatically on missed sessions.",
    icon: CalendarCheck,
  },
  {
    title: "Test & Performance Analytics",
    description:
      "Publish weekly test scores, track subject-wise progress, and highlight students who need support.",
    icon: BarChart3,
  },
  {
    title: "Transparent Fee Records",
    description:
      "Monitor installment schedules, completed payments, and upcoming reminders without manual spreadsheets.",
    icon: CreditCard,
  },
];

const demoMetrics = [
  { label: "Active Batches", value: "12" },
  { label: "Enrolled Students", value: "340+" },
  { label: "Weekly Attendance", value: "94.2%" },
  { label: "Parent Updates Sent", value: "1,280" },
];

export default function HomePage() {
  return (
    <div className="bg-white text-[#0b1f3a]">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#071529] via-[#0b1f3a] to-[#13315c] text-white">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#38bdf8]/40 bg-[#13315c]/80 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#bae6fd]">
                <ShieldCheck className="h-4 w-4 text-[#38bdf8]" />
                Coaching Management System
              </div>

              <h1 className="mt-5 text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
                VRM Classes
              </h1>
              <p className="mt-3 text-xl font-medium text-[#bae6fd] sm:text-2xl">
                Smart Coaching Management System for Teachers, Students &amp;
                Parents
              </p>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">
                Streamline daily attendance, batch schedules, test results, and
                parent communication in one unified academic platform built for
                modern coaching institutes.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <Link
                  href="/login"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#38bdf8] px-6 py-3.5 text-sm font-semibold text-[#0b1f3a] shadow-sm transition-colors hover:bg-[#bae6fd]"
                >
                  Portal Sign In
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/teacher"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/25 bg-[#13315c]/70 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#1e3a5f]"
                >
                  Explore Teacher Portal
                </Link>
                <Link
                  href="/parent"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#bae6fd]/40 bg-white/10 px-6 py-3.5 text-sm font-semibold text-[#e0f2fe] transition-colors hover:bg-white/20"
                >
                  Explore Parent Portal
                </Link>
              </div>
            </div>

            {/* Hero Overview Card */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-[#38bdf8]/25 bg-white/10 p-6 backdrop-blur-sm">
                <div className="flex items-center justify-between border-b border-white/15 pb-4">
                  <div>
                    <p className="text-sm font-semibold text-white">
                      Institute Snapshot
                    </p>
                    <p className="text-xs text-[#bae6fd]">
                      Academic Operations Overview
                    </p>
                  </div>
                  <span className="rounded-full bg-[#dbeafe] px-2.5 py-1 text-xs font-semibold text-[#0b1f3a]">
                    Demo data
                  </span>
                </div>

                <div className="mt-5 grid grid-cols-2 gap-4">
                  {demoMetrics.map((item) => (
                    <div
                      key={item.label}
                      className="rounded-xl border border-white/10 bg-[#0b1f3a]/70 p-4"
                    >
                      <p className="text-2xl font-bold text-[#38bdf8]">
                        {item.value}
                      </p>
                      <p className="mt-1 text-xs font-medium text-white/80">
                        {item.label}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-5 rounded-xl bg-[#e0f2fe] p-4 text-[#0b1f3a]">
                  <p className="text-xs font-semibold uppercase tracking-wide text-[#13315c]">
                    Quick Access
                  </p>
                  <p className="mt-1 text-sm font-medium">
                    Preview the Teacher and Parent workspaces immediately, or
                    connect Supabase when ready for live authentication.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Capabilities */}
      <section className="bg-[#f0f7ff] py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-wider text-[#13315c]">
              Platform Capabilities
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#0b1f3a] sm:text-4xl">
              Everything VRM Classes needs in one place
            </h2>
            <p className="mt-3 text-base text-[#1e3a5f]">
              Designed to keep classroom operations organized for educators and
              progress transparent for families.
            </p>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <div
                  key={feature.title}
                  className="rounded-2xl border border-[#dbeafe] bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#dbeafe] text-[#0b1f3a]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-lg font-semibold text-[#0b1f3a]">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#334e68]">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Dedicated Portals Section */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-2">
            <div className="flex flex-col justify-between rounded-2xl border border-[#dbeafe] bg-[#f8fbff] p-8">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 rounded-lg bg-[#0b1f3a] px-3 py-1.5 text-xs font-semibold text-white">
                    <Users className="h-4 w-4 text-[#38bdf8]" />
                    Faculty Workspace
                  </span>
                  <span className="rounded-full bg-[#dbeafe] px-2.5 py-1 text-xs font-semibold text-[#13315c]">
                    Demo data
                  </span>
                </div>
                <h3 className="mt-5 text-2xl font-bold text-[#0b1f3a]">
                  Teacher Portal
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#334e68]">
                  Manage assigned batches, mark daily attendance, upload test
                  marks, and share academic feedback directly with parents.
                </p>
              </div>
              <div className="mt-6">
                <Link
                  href="/teacher"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#0b1f3a] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#13315c]"
                >
                  Open Teacher Portal
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-2xl border border-[#bae6fd] bg-[#f0f7ff] p-8">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 rounded-lg bg-[#13315c] px-3 py-1.5 text-xs font-semibold text-white">
                    <ShieldCheck className="h-4 w-4 text-[#38bdf8]" />
                    Family Workspace
                  </span>
                  <span className="rounded-full bg-white px-2.5 py-1 text-xs font-semibold text-[#13315c] ring-1 ring-[#bae6fd]">
                    Demo data
                  </span>
                </div>
                <h3 className="mt-5 text-2xl font-bold text-[#0b1f3a]">
                  Parent Portal
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#334e68]">
                  Stay updated on your child&apos;s attendance percentage,
                  upcoming classes, test scores, fee status, and faculty notes.
                </p>
              </div>
              <div className="mt-6">
                <Link
                  href="/parent"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#38bdf8] px-5 py-2.5 text-sm font-semibold text-[#0b1f3a] transition-colors hover:bg-[#bae6fd]"
                >
                  Open Parent Portal
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
