import Link from "next/link";
import {
  ArrowLeft,
  Award,
  CalendarCheck,
  CreditCard,
  MessageSquare,
  User,
} from "lucide-react";

const demoScores = [
  {
    subject: "Mathematics",
    test: "Unit Test - Trigonometry",
    score: "91 / 100",
    date: "12 Dec 2026",
  },
  {
    subject: "Science",
    test: "Weekly Quiz - Optics",
    score: "86 / 100",
    date: "08 Dec 2026",
  },
  {
    subject: "English",
    test: "Grammar & Comprehension",
    score: "88 / 100",
    date: "03 Dec 2026",
  },
];

const demoSchedule = [
  {
    subject: "Mathematics (Class 10 Batch A)",
    timing: "Tomorrow • 07:30 AM - 09:00 AM",
    faculty: "Prof. R. Verma",
  },
  {
    subject: "Science Foundation Lab",
    timing: "Friday • 04:30 PM - 06:00 PM",
    faculty: "Dr. M. Kulkarni",
  },
];

export default function ParentPage() {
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
                Placeholder Parent Workspace
              </span>
            </div>
            <h1 className="mt-3 text-2xl font-bold sm:text-3xl">
              Parent Portal
            </h1>
            <p className="mt-1 text-sm text-white/80">
              Track student attendance, assessment scores, fee status, and
              teacher updates at VRM Classes.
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
                Student
              </span>
              <User className="h-5 w-5 text-[#0284c7]" />
            </div>
            <p className="mt-3 text-xl font-bold text-[#0b1f3a]">
              Aarav Sharma
            </p>
            <p className="mt-1 text-xs text-[#486581]">
              Class 10 • Batch A (Demo data)
            </p>
          </div>

          <div className="rounded-2xl border border-[#dbeafe] bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#486581]">
                Attendance
              </span>
              <CalendarCheck className="h-5 w-5 text-[#0284c7]" />
            </div>
            <p className="mt-3 text-3xl font-bold text-[#0b1f3a]">96%</p>
            <p className="mt-1 text-xs text-[#486581]">
              24 / 25 classes (Demo data)
            </p>
          </div>

          <div className="rounded-2xl border border-[#dbeafe] bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#486581]">
                Average Score
              </span>
              <Award className="h-5 w-5 text-[#0284c7]" />
            </div>
            <p className="mt-3 text-3xl font-bold text-[#0b1f3a]">88.3%</p>
            <p className="mt-1 text-xs text-[#486581]">
              Last 3 assessments (Demo data)
            </p>
          </div>

          <div className="rounded-2xl border border-[#dbeafe] bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#486581]">
                Fee Status
              </span>
              <CreditCard className="h-5 w-5 text-[#0284c7]" />
            </div>
            <p className="mt-3 text-xl font-bold text-[#0369a1]">
              Term 2 Paid
            </p>
            <p className="mt-1 text-xs text-[#486581]">
              Next due: 15 Jan 2027 (Demo data)
            </p>
          </div>
        </div>

        {/* Scores & Schedule */}
        <div className="grid gap-6 lg:grid-cols-2">
          <section className="rounded-2xl border border-[#dbeafe] bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between border-b border-[#e2e8f0] pb-4">
              <h2 className="text-lg font-bold text-[#0b1f3a]">
                Recent Test Results
              </h2>
              <span className="rounded-full bg-[#dbeafe] px-2.5 py-0.5 text-xs font-semibold text-[#13315c]">
                Demo data
              </span>
            </div>
            <div className="mt-4 space-y-3">
              {demoScores.map((item) => (
                <div
                  key={item.test}
                  className="flex flex-col justify-between gap-2 rounded-xl border border-[#e0f2fe] bg-[#f8fbff] p-4 sm:flex-row sm:items-center"
                >
                  <div>
                    <p className="font-semibold text-[#0b1f3a]">
                      {item.subject} — {item.test}
                    </p>
                    <p className="text-xs text-[#486581]">{item.date}</p>
                  </div>
                  <span className="inline-flex self-start rounded-lg bg-[#0b1f3a] px-3 py-1 text-xs font-semibold text-[#38bdf8] sm:self-center">
                    {item.score}
                  </span>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-2xl border border-[#dbeafe] bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between border-b border-[#e2e8f0] pb-4">
              <div className="flex items-center gap-2">
                <MessageSquare className="h-5 w-5 text-[#0284c7]" />
                <h2 className="text-lg font-bold text-[#0b1f3a]">
                  Upcoming Classes &amp; Remarks
                </h2>
              </div>
              <span className="rounded-full bg-[#dbeafe] px-2.5 py-0.5 text-xs font-semibold text-[#13315c]">
                Demo data
              </span>
            </div>

            <div className="mt-4 space-y-3">
              {demoSchedule.map((item) => (
                <div
                  key={item.subject}
                  className="rounded-xl border border-[#e0f2fe] bg-[#f8fbff] p-4"
                >
                  <p className="font-semibold text-[#0b1f3a]">{item.subject}</p>
                  <p className="mt-1 text-xs text-[#486581]">
                    {item.timing} • {item.faculty}
                  </p>
                </div>
              ))}

              <div className="rounded-xl bg-[#e0f2fe] p-4 text-[#0b1f3a]">
                <p className="text-xs font-semibold uppercase tracking-wide text-[#13315c]">
                  Faculty Note (Demo data)
                </p>
                <p className="mt-1 text-sm">
                  Consistent participation in problem-solving sessions.
                  Recommended to review optics numericals before Friday&apos;s
                  practice test.
                </p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
