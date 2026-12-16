import Link from "next/link";
import {
  ArrowLeft,
  BookOpen,
  CalendarCheck,
  ClipboardList,
  Clock,
  Users,
} from "lucide-react";

const demoBatches = [
  {
    name: "Class 10 - Mathematics (Morning)",
    students: 38,
    schedule: "Mon, Wed, Fri • 07:30 AM",
    attendance: "95%",
  },
  {
    name: "Class 12 - Physics (Core Batch)",
    students: 32,
    schedule: "Tue, Thu, Sat • 09:00 AM",
    attendance: "92%",
  },
  {
    name: "Class 9 - Science Foundation",
    students: 44,
    schedule: "Mon to Fri • 04:30 PM",
    attendance: "96%",
  },
];

const demoEvaluations = [
  {
    assessment: "Quadratic Equations Unit Test",
    batch: "Class 10 - Mathematics",
    avgScore: "81 / 100",
    status: "Published",
  },
  {
    assessment: "Electrostatics Quiz #4",
    batch: "Class 12 - Physics",
    avgScore: "76 / 100",
    status: "Grading",
  },
  {
    assessment: "Motion & Laws Worksheet",
    batch: "Class 9 - Science Foundation",
    avgScore: "84 / 100",
    status: "Published",
  },
];

export default function TeacherPage() {
  return (
    <div className="bg-[#f0f7ff] px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl space-y-8">
        {/* Header Banner */}
        <div className="flex flex-col justify-between gap-4 rounded-2xl bg-[#0b1f3a] p-6 text-white shadow-sm sm:flex-row sm:items-center sm:p-8">
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="rounded-full bg-[#38bdf8] px-3 py-1 text-xs font-bold uppercase tracking-wide text-[#0b1f3a]">
                Demo data
              </span>
              <span className="text-xs font-medium text-[#bae6fd]">
                Placeholder Teacher Workspace
              </span>
            </div>
            <h1 className="mt-3 text-2xl font-bold sm:text-3xl">
              Teacher Portal
            </h1>
            <p className="mt-1 text-sm text-white/80">
              Overview of assigned batches, attendance status, and recent test
              evaluations for VRM Classes.
            </p>
          </div>

          <Link
            href="/"
            className="inline-flex items-center gap-2 self-start rounded-xl border border-white/25 bg-[#13315c] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1e3a5f] sm:self-center"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Link>
        </div>

        {/* Summary Cards */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-[#dbeafe] bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#486581]">
                Assigned Batches
              </span>
              <BookOpen className="h-5 w-5 text-[#0284c7]" />
            </div>
            <p className="mt-3 text-3xl font-bold text-[#0b1f3a]">3</p>
            <p className="mt-1 text-xs text-[#486581]">Demo data</p>
          </div>

          <div className="rounded-2xl border border-[#dbeafe] bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#486581]">
                Total Students
              </span>
              <Users className="h-5 w-5 text-[#0284c7]" />
            </div>
            <p className="mt-3 text-3xl font-bold text-[#0b1f3a]">114</p>
            <p className="mt-1 text-xs text-[#486581]">Demo data</p>
          </div>

          <div className="rounded-2xl border border-[#dbeafe] bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#486581]">
                Avg Attendance
              </span>
              <CalendarCheck className="h-5 w-5 text-[#0284c7]" />
            </div>
            <p className="mt-3 text-3xl font-bold text-[#0b1f3a]">94.3%</p>
            <p className="mt-1 text-xs text-[#486581]">Demo data</p>
          </div>

          <div className="rounded-2xl border border-[#dbeafe] bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#486581]">
                Classes Today
              </span>
              <Clock className="h-5 w-5 text-[#0284c7]" />
            </div>
            <p className="mt-3 text-3xl font-bold text-[#0b1f3a]">2</p>
            <p className="mt-1 text-xs text-[#486581]">Demo data</p>
          </div>
        </div>

        {/* Batches & Evaluations */}
        <div className="grid gap-6 lg:grid-cols-2">
          <section className="rounded-2xl border border-[#dbeafe] bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between border-b border-[#e2e8f0] pb-4">
              <h2 className="text-lg font-bold text-[#0b1f3a]">
                Active Batches
              </h2>
              <span className="rounded-full bg-[#dbeafe] px-2.5 py-0.5 text-xs font-semibold text-[#13315c]">
                Demo data
              </span>
            </div>
            <div className="mt-4 space-y-3">
              {demoBatches.map((batch) => (
                <div
                  key={batch.name}
                  className="flex flex-col justify-between gap-2 rounded-xl border border-[#e0f2fe] bg-[#f8fbff] p-4 sm:flex-row sm:items-center"
                >
                  <div>
                    <p className="font-semibold text-[#0b1f3a]">{batch.name}</p>
                    <p className="text-xs text-[#486581]">
                      {batch.schedule} • {batch.students} students
                    </p>
                  </div>
                  <span className="inline-flex self-start rounded-lg bg-[#dbeafe] px-2.5 py-1 text-xs font-semibold text-[#0b1f3a] sm:self-center">
                    {batch.attendance} Attendance
                  </span>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-2xl border border-[#dbeafe] bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between border-b border-[#e2e8f0] pb-4">
              <div className="flex items-center gap-2">
                <ClipboardList className="h-5 w-5 text-[#0284c7]" />
                <h2 className="text-lg font-bold text-[#0b1f3a]">
                  Recent Test Evaluations
                </h2>
              </div>
              <span className="rounded-full bg-[#dbeafe] px-2.5 py-0.5 text-xs font-semibold text-[#13315c]">
                Demo data
              </span>
            </div>
            <div className="mt-4 space-y-3">
              {demoEvaluations.map((item) => (
                <div
                  key={item.assessment}
                  className="flex flex-col justify-between gap-2 rounded-xl border border-[#e0f2fe] bg-[#f8fbff] p-4 sm:flex-row sm:items-center"
                >
                  <div>
                    <p className="font-semibold text-[#0b1f3a]">
                      {item.assessment}
                    </p>
                    <p className="text-xs text-[#486581]">
                      {item.batch} • Avg: {item.avgScore}
                    </p>
                  </div>
                  <span
                    className={`inline-flex self-start rounded-lg px-2.5 py-1 text-xs font-semibold sm:self-center ${
                      item.status === "Published"
                        ? "bg-[#e0f2fe] text-[#0369a1]"
                        : "bg-[#0b1f3a] text-white"
                    }`}
                  >
                    {item.status}
                  </span>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
