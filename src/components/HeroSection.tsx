"use client";

import { useState } from "react";
import {
  ArrowDownRight,
  Check,
  Copy,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Sparkles,
  Terminal,
  User,
} from "lucide-react";
import { FaLinkedin } from "react-icons/fa6";
import { PROFILE, STATS } from "@/data/portfolio";

export function HeroSection() {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  return (
    <section id="top" className="relative pt-10 pb-14 sm:pt-14 sm:pb-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Main Asymmetric Grid */}
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Left Column: Intro + Headline + CTAs */}
          <div className="lg:col-span-7">
            {/* Status Sticker */}
            <div className="mb-6 flex flex-wrap items-center gap-3">
              <span className="neo-box-sm inline-flex items-center gap-2 bg-[#A3E635] px-3 py-1 font-mono text-xs font-bold uppercase tracking-wider">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-black opacity-50" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full border border-black bg-black" />
                </span>
                {PROFILE.availability}
              </span>
              <span className="neo-box-sm inline-flex items-center gap-1.5 bg-white px-3 py-1 font-mono text-xs font-bold uppercase tracking-wider">
                <MapPin className="h-3.5 w-3.5" strokeWidth={2.5} />
                {PROFILE.location}
              </span>
            </div>

            {/* Huge Display Headline */}
            <h1 className="text-5xl font-black uppercase leading-[0.95] tracking-tight sm:text-6xl lg:text-7xl">
              Hey, I&apos;m{" "}
              <span className="relative mt-2 inline-block border-[3px] border-black bg-[#FFDB58] px-3 py-1 shadow-[6px_6px_0px_0px_#000] -rotate-1">
                {PROFILE.name}
              </span>
            </h1>

            {/* Subtitle Strip */}
            <div className="mt-6 flex flex-wrap items-center gap-2.5 text-lg font-bold sm:text-2xl">
              <span className="border-b-[4px] border-black bg-[#69D2E7] px-2 py-0.5">
                Software Developer
              </span>
              <span className="font-mono text-base font-black">&times;</span>
              <span className="border-b-[4px] border-black bg-[#FF90E8] px-2 py-0.5">
                Cybersecurity Student
              </span>
            </div>

            {/* Bio Summary */}
            <p className="mt-6 max-w-2xl border-l-[4px] border-black bg-white/90 p-4 text-base font-medium leading-relaxed text-black/90 sm:text-lg neo-box-sm">
              {PROFILE.summary}
            </p>

            {/* Primary CTAs */}
            <div className="mt-7 flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="neo-btn inline-flex items-center gap-2 bg-[#FFDB58] px-6 py-3.5 text-base font-black uppercase tracking-wide"
              >
                Explore Projects
                <ArrowDownRight className="h-5 w-5" strokeWidth={2.75} />
              </a>
              <a
                href="#contact"
                className="neo-btn inline-flex items-center gap-2 bg-white px-6 py-3.5 text-base font-black uppercase tracking-wide"
              >
                Get In Touch
                <Mail className="h-5 w-5" strokeWidth={2.5} />
              </a>
            </div>

            {/* Quick Social / Contact Pills */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={PROFILE.linkedinHref}
                target="_blank"
                rel="noopener noreferrer"
                className="neo-btn inline-flex items-center gap-2 bg-[#69D2E7] px-3.5 py-2 font-mono text-xs font-bold"
              >
                <FaLinkedin className="h-4 w-4" />
                LinkedIn
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="neo-btn inline-flex cursor-pointer items-center gap-2 bg-white px-3.5 py-2 font-mono text-xs font-bold"
              >
                {copiedEmail ? (
                  <>
                    <Check className="h-4 w-4" strokeWidth={3} />
                    Copied!
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" strokeWidth={2.5} />
                    {PROFILE.email}
                  </>
                )}
              </button>
              <a
                href={PROFILE.phoneHref}
                className="neo-btn inline-flex items-center gap-2 bg-[#FF90E8] px-3.5 py-2 font-mono text-xs font-bold"
              >
                <Phone className="h-3.5 w-3.5" strokeWidth={2.5} />
                {PROFILE.phone}
              </a>
            </div>
          </div>

          {/* Right Column: Neobrutalist Browser-Frame Photo Placeholder */}
          <div className="relative mx-auto w-full max-w-md lg:col-span-5 lg:max-w-none">
            {/* Floating Decorative Sticker Top-Left */}
            <div
              style={{ ["--sticker-rotate" as string]: "-6deg" }}
              className="animate-float-sticker neo-box-sm absolute -top-5 -left-3 z-20 hidden items-center gap-1.5 bg-[#FF8A5B] px-3 py-1.5 font-mono text-xs font-black uppercase sm:flex"
            >
              <Terminal className="h-3.5 w-3.5" strokeWidth={2.75} />
              FULL-STACK DEV
            </div>

            {/* Browser / Window Frame */}
            <div className="neo-box-lg relative z-10 overflow-hidden bg-white">
              {/* Window Title Bar */}
              <div className="flex items-center justify-between border-b-[3px] border-black bg-[#FFDB58] px-3.5 py-2.5">
                <div className="flex items-center gap-2">
                  <span className="h-3.5 w-3.5 border-2 border-black bg-[#FF8A5B]" />
                  <span className="h-3.5 w-3.5 border-2 border-black bg-white" />
                  <span className="h-3.5 w-3.5 border-2 border-black bg-[#A3E635]" />
                </div>
                <span className="border-2 border-black bg-white px-2.5 py-0.5 font-mono text-[11px] font-bold">
                  sunay_profile.png
                </span>
                <Sparkles className="h-4 w-4" strokeWidth={2.5} />
              </div>

              {/*
                PHOTO PLACEHOLDER
                To add your real photo:
                1. Save your image to: public/profile.jpg
                2. Replace the placeholder div below with:
                   <img
                     src="/profile.jpg"
                     alt="Sunay N"
                     className="h-full w-full object-cover object-top"
                   />
              */}
              <div className="relative flex aspect-[4/4.2] w-full flex-col items-center justify-center overflow-hidden bg-[#C4B5FD] p-6">
                {/* Geometric Retro Background Shapes */}
                <div className="absolute top-6 right-6 h-16 w-16 rotate-12 border-[3px] border-black bg-[#FFDB58]" />
                <div className="absolute bottom-14 left-5 h-12 w-12 rounded-full border-[3px] border-black bg-[#A3E635]" />
                <div className="absolute top-1/2 left-6 h-5 w-5 border-2 border-black bg-[#FF90E8] rotate-45" />

                {/* Subtle Dot Matrix Overlay */}
                <div
                  className="pointer-events-none absolute inset-0 opacity-20"
                  style={{
                    backgroundImage:
                      "radial-gradient(#000 1.5px, transparent 1.5px)",
                    backgroundSize: "16px 16px",
                  }}
                />

                {/* Dashed Dropzone Avatar Placeholder */}
                <div className="relative z-10 flex h-full w-full flex-col items-center justify-center border-[3px] border-dashed border-black bg-[#FFFDF5]/90 p-5 text-center">
                  <div className="neo-box mb-4 flex h-28 w-28 items-center justify-center rounded-full bg-[#69D2E7] sm:h-32 sm:w-32">
                    <User className="h-16 w-16 text-black" strokeWidth={2.2} />
                  </div>

                  <p className="font-mono text-xs font-black uppercase tracking-widest text-black/70">
                    [ PHOTO PLACEHOLDER ]
                  </p>
                  <p className="mt-1.5 text-xl font-black uppercase tracking-tight">
                    Your Portrait Here
                  </p>
                  <span className="mt-3 border-2 border-black bg-[#FFDB58] px-2.5 py-1 font-mono text-[11px] font-bold">
                    Drop file at /public/profile.jpg
                  </span>
                </div>
              </div>

              {/* Bottom Caption Bar */}
              <div className="flex items-center justify-between border-t-[3px] border-black bg-white px-4 py-3">
                <div>
                  <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-black/60">
                    Identity Card
                  </p>
                  <p className="text-sm font-black uppercase">
                    {PROFILE.name} &mdash; B.Tech &apos;27
                  </p>
                </div>
                <span className="flex items-center gap-1 border-2 border-black bg-[#A3E635] px-2 py-1 font-mono text-[11px] font-black">
                  <ShieldCheck className="h-3.5 w-3.5" strokeWidth={2.75} />
                  VERIFIED
                </span>
              </div>
            </div>

            {/* Floating Sticker Bottom-Right */}
            <div
              style={{ ["--sticker-rotate" as string]: "4deg" }}
              className="animate-float-sticker neo-box-sm absolute -right-2 -bottom-5 z-20 hidden bg-[#FF90E8] px-3 py-1.5 font-mono text-xs font-black uppercase sm:block"
            >
              JAVA &bull; C &bull; JS &bull; PY
            </div>
          </div>
        </div>

        {/* 4-Column Quick Impact Strip */}
        <div className="mt-14 grid grid-cols-2 gap-4 lg:mt-16 lg:grid-cols-4">
          {STATS.map((stat) => (
            <div
              key={stat.label}
              style={{ backgroundColor: stat.color }}
              className="neo-box neo-card-hover p-4 sm:p-5"
            >
              <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-black/75">
                {stat.label}
              </p>
              <p className="mt-1 text-2xl font-black tracking-tight sm:text-3xl">
                {stat.value}
              </p>
              <p className="mt-1 text-xs font-bold sm:text-sm">{stat.sub}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
