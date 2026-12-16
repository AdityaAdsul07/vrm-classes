import Link from "next/link";
import { GraduationCap } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-[#dbeafe] bg-[#0b1f3a] text-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#1e3a5f] text-[#bae6fd]">
            <GraduationCap className="h-5 w-5" />
          </span>
          <div>
            <p className="text-sm font-semibold text-white">VRM Classes</p>
            <p className="text-xs text-[#bae6fd]">
              Coaching Management System
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-5 text-sm text-white/80">
          <Link href="/" className="transition-colors hover:text-[#bae6fd]">
            Home
          </Link>
          <Link
            href="/teacher"
            className="transition-colors hover:text-[#bae6fd]"
          >
            Teacher Portal
          </Link>
          <Link
            href="/parent"
            className="transition-colors hover:text-[#bae6fd]"
          >
            Parent Portal
          </Link>
          <Link href="/login" className="transition-colors hover:text-[#bae6fd]">
            Sign In
          </Link>
        </div>
      </div>
    </footer>
  );
}
