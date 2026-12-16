"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { GraduationCap, Menu, X } from "lucide-react";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/teacher", label: "Teacher Portal" },
  { href: "/parent", label: "Parent Portal" },
];

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[#1e3a5f] bg-[#0b1f3a] text-white shadow-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex items-center gap-3 focus:outline-none"
          onClick={() => setMobileOpen(false)}
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#dbeafe] text-[#0b1f3a] shadow-sm">
            <GraduationCap className="h-6 w-6" />
          </span>
          <div className="leading-tight">
            <span className="block text-lg font-bold tracking-tight text-white">
              VRM Classes
            </span>
            <span className="block text-xs font-medium text-[#bae6fd]">
              Coaching Management System
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-2 md:flex" aria-label="Primary">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-[#1e3a5f] text-[#bae6fd]"
                    : "text-white/85 hover:bg-[#13315c] hover:text-white"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          <Link
            href="/login"
            className={`ml-2 rounded-lg px-4 py-2 text-sm font-semibold transition-colors ${
              pathname === "/login"
                ? "bg-white text-[#0b1f3a]"
                : "bg-[#38bdf8] text-[#0b1f3a] hover:bg-[#bae6fd]"
            }`}
          >
            Sign In
          </Link>
        </nav>

        {/* Mobile Menu Button */}
        <button
          type="button"
          className="inline-flex items-center justify-center rounded-lg p-2 text-white/90 hover:bg-[#13315c] hover:text-white focus:outline-none focus:ring-2 focus:ring-[#38bdf8] md:hidden"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label="Toggle navigation menu"
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          className="border-t border-[#1e3a5f] bg-[#0d2544] px-4 py-3 md:hidden"
          aria-label="Mobile"
        >
          <div className="flex flex-col gap-1.5">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-lg px-3.5 py-2.5 text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-[#1e3a5f] text-[#bae6fd]"
                      : "text-white/90 hover:bg-[#13315c] hover:text-white"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
            <Link
              href="/login"
              onClick={() => setMobileOpen(false)}
              className="mt-1 rounded-lg bg-[#38bdf8] px-3.5 py-2.5 text-center text-sm font-semibold text-[#0b1f3a] transition-colors hover:bg-[#bae6fd]"
            >
              Sign In
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
