"use client";

import { useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

const NAV_LINKS = [
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b-[3px] border-black bg-[#FFFDF5]">
      <div className="mx-auto flex h-18 max-w-6xl items-center justify-between px-4 sm:px-6">
        {/* Monogram Logo */}
        <a
          href="#top"
          className="group flex items-center gap-3 focus:outline-none"
        >
          <span className="neo-box-sm flex h-10 w-10 items-center justify-center bg-[#FFDB58] font-mono text-base font-black tracking-tight transition-transform group-hover:-rotate-6">
            {PROFILE.initials}
          </span>
          <span className="flex flex-col leading-none">
            <span className="text-lg font-black tracking-tight">
              {PROFILE.name}
            </span>
            <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-black/70">
              DEV &bull; CYBERSEC
            </span>
          </span>
        </a>

        {/* Desktop Links */}
        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="border-2 border-transparent px-3 py-1.5 text-sm font-bold uppercase tracking-wide transition-all hover:border-black hover:bg-[#FFDB58] hover:shadow-[3px_3px_0px_0px_#000]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* CTA Button */}
        <div className="hidden md:block">
          <a
            href="#contact"
            className="neo-btn inline-flex items-center gap-1.5 bg-[#A3E635] px-4 py-2 text-sm font-black uppercase tracking-wide"
          >
            Let&apos;s Talk
            <ArrowUpRight className="h-4 w-4" strokeWidth={2.75} />
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          aria-expanded={open}
          className="neo-btn flex h-10 w-10 items-center justify-center bg-[#FFDB58] md:hidden"
        >
          {open ? (
            <X className="h-5 w-5" strokeWidth={2.75} />
          ) : (
            <Menu className="h-5 w-5" strokeWidth={2.75} />
          )}
        </button>
      </div>

      {/* Mobile Drawer */}
      {open ? (
        <div className="border-t-[3px] border-black bg-[#FFDB58] md:hidden">
          <nav
            className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-4"
            aria-label="Mobile"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="neo-box-sm bg-white px-4 py-2.5 text-sm font-black uppercase tracking-wide active:translate-x-0.5 active:translate-y-0.5"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="neo-box-sm mt-1 flex items-center justify-center gap-2 bg-[#A3E635] px-4 py-2.5 text-sm font-black uppercase tracking-wide"
            >
              Let&apos;s Talk
              <ArrowUpRight className="h-4 w-4" strokeWidth={2.75} />
            </a>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
