"use client";

import { useState } from "react";
import {
  ArrowUp,
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  Phone,
  Sparkles,
} from "lucide-react";
import { FaLinkedin } from "react-icons/fa6";
import { PROFILE } from "@/data/portfolio";

const MARQUEE_WORDS = [
  "OPEN TO COLLABORATE",
  "FULL-STACK ENGINEERING",
  "CYBERSECURITY MINDSET",
  "CLEAN REST APIS",
  "POSTGRESQL & SQL",
  "REACT & NEXT.JS",
];

export function ContactSection() {
  const [copiedField, setCopiedField] = useState<"email" | "phone" | null>(
    null
  );

  const handleCopy = async (value: string, field: "email" | "phone") => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      setCopiedField(null);
    }
  };

  return (
    <footer id="contact" className="mt-8">
      {/* Accent Ticker Strip */}
      <div className="marquee-container overflow-hidden border-y-[4px] border-black bg-black py-3 text-[#FFDB58]">
        <div className="marquee-strip-left">
          {[...MARQUEE_WORDS, ...MARQUEE_WORDS, ...MARQUEE_WORDS].map(
            (word, i) => (
              <span
                key={`${word}-${i}`}
                className="mx-6 inline-flex items-center gap-3 font-mono text-sm font-black uppercase tracking-widest whitespace-nowrap"
              >
                <Sparkles className="h-4 w-4 text-[#A3E635]" />
                {word}
              </span>
            )
          )}
        </div>
      </div>

      {/* Main Contact CTA Block */}
      <div className="bg-[#FFDB58] py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="neo-box-lg bg-white p-6 sm:p-10">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div>
                <span className="neo-box-sm inline-block bg-[#A3E635] px-3 py-1 font-mono text-xs font-bold uppercase tracking-widest">
                  Get In Touch
                </span>
                <h2 className="mt-4 text-4xl font-black uppercase leading-[0.98] tracking-tight sm:text-5xl lg:text-6xl">
                  Let&apos;s Build Something{" "}
                  <span className="inline-block border-[3px] border-black bg-[#FF90E8] px-2.5 py-0.5 shadow-[4px_4px_0px_0px_#000] rotate-1">
                    Bold.
                  </span>
                </h2>
                <p className="mt-4 max-w-xl text-base font-semibold leading-relaxed text-black/80 sm:text-lg">
                  Always excited to connect on software engineering, backend
                  APIs, full-stack products, and cybersecurity opportunities.
                </p>
              </div>

              <a
                href={PROFILE.emailHref}
                className="neo-btn inline-flex shrink-0 items-center justify-center gap-2 bg-[#A3E635] px-7 py-4 text-base font-black uppercase tracking-wide"
              >
                Say Hello
                <ArrowUpRight className="h-5 w-5" strokeWidth={2.75} />
              </a>
            </div>

            {/* 3 Contact Cards */}
            <div className="mt-10 grid gap-4 md:grid-cols-3">
              {/* Email Card */}
              <div className="neo-box flex flex-col justify-between bg-[#69D2E7] p-5">
                <div className="flex items-center justify-between">
                  <span className="flex h-10 w-10 items-center justify-center border-[2.5px] border-black bg-white">
                    <Mail className="h-5 w-5" strokeWidth={2.5} />
                  </span>
                  <button
                    type="button"
                    onClick={() => handleCopy(PROFILE.email, "email")}
                    className="neo-btn inline-flex cursor-pointer items-center gap-1 bg-white px-2.5 py-1 font-mono text-[11px] font-bold uppercase"
                  >
                    {copiedField === "email" ? (
                      <>
                        <Check className="h-3.5 w-3.5" strokeWidth={3} />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" strokeWidth={2.5} />
                        Copy
                      </>
                    )}
                  </button>
                </div>
                <div className="mt-5">
                  <p className="font-mono text-[10px] font-black uppercase tracking-widest text-black/75">
                    Email
                  </p>
                  <a
                    href={PROFILE.emailHref}
                    className="mt-0.5 block break-all text-sm font-black underline decoration-2 underline-offset-4 sm:text-base"
                  >
                    {PROFILE.email}
                  </a>
                </div>
              </div>

              {/* Phone Card */}
              <div className="neo-box flex flex-col justify-between bg-[#FF90E8] p-5">
                <div className="flex items-center justify-between">
                  <span className="flex h-10 w-10 items-center justify-center border-[2.5px] border-black bg-white">
                    <Phone className="h-5 w-5" strokeWidth={2.5} />
                  </span>
                  <button
                    type="button"
                    onClick={() => handleCopy(PROFILE.phone, "phone")}
                    className="neo-btn inline-flex cursor-pointer items-center gap-1 bg-white px-2.5 py-1 font-mono text-[11px] font-bold uppercase"
                  >
                    {copiedField === "phone" ? (
                      <>
                        <Check className="h-3.5 w-3.5" strokeWidth={3} />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" strokeWidth={2.5} />
                        Copy
                      </>
                    )}
                  </button>
                </div>
                <div className="mt-5">
                  <p className="font-mono text-[10px] font-black uppercase tracking-widest text-black/75">
                    Phone
                  </p>
                  <a
                    href={PROFILE.phoneHref}
                    className="mt-0.5 block text-base font-black underline decoration-2 underline-offset-4"
                  >
                    {PROFILE.phone}
                  </a>
                </div>
              </div>

              {/* LinkedIn Card */}
              <div className="neo-box flex flex-col justify-between bg-[#FF8A5B] p-5">
                <div className="flex items-center justify-between">
                  <span className="flex h-10 w-10 items-center justify-center border-[2.5px] border-black bg-white">
                    <FaLinkedin className="h-5 w-5" />
                  </span>
                  <a
                    href={PROFILE.linkedinHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="neo-btn inline-flex items-center gap-1 bg-white px-2.5 py-1 font-mono text-[11px] font-bold uppercase"
                  >
                    Visit
                    <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2.75} />
                  </a>
                </div>
                <div className="mt-5">
                  <p className="font-mono text-[10px] font-black uppercase tracking-widest text-black/75">
                    LinkedIn
                  </p>
                  <a
                    href={PROFILE.linkedinHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-0.5 block break-all text-sm font-black underline decoration-2 underline-offset-4"
                  >
                    {PROFILE.linkedinDisplay}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="border-t-[4px] border-black bg-black py-5 text-white">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6">
          <p className="font-mono text-xs font-bold uppercase tracking-wider">
            &copy; 2026 {PROFILE.name} &mdash; Built with Next.js &amp;
            Neobrutalism
          </p>
          <a
            href="#top"
            className="inline-flex items-center gap-1.5 border-2 border-[#FFDB58] bg-[#FFDB58] px-3 py-1.5 font-mono text-xs font-black uppercase text-black transition-transform hover:-translate-y-0.5"
          >
            Back to Top
            <ArrowUp className="h-3.5 w-3.5" strokeWidth={3} />
          </a>
        </div>
      </div>
    </footer>
  );
}
