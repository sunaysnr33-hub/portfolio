"use client";

import { useState } from "react";
import {
  ArrowRight,
  BarChart3,
  BrainCircuit,
  Check,
  Database,
  ExternalLink,
  Eye,
  EyeOff,
  FolderKanban,
  Gauge,
  KeyRound,
  Lock,
  Orbit,
  Rocket,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";
import { PROJECTS } from "@/data/portfolio";

function ExoplanetPreview() {
  const highlights = [
    { label: "Exoplanets", value: "14,000+", sub: "Kepler • K2 • TESS", icon: Database, color: "#69D2E7" },
    { label: "Load Time", value: "~200ms", sub: "Down from 10s", icon: Gauge, color: "#FFDB58" },
    { label: "Rendering", value: "60 FPS", sub: "GPU Instancing", icon: Orbit, color: "#FF90E8" },
    { label: "AI Assistant", value: "Gemini", sub: "Structured JSON", icon: Sparkles, color: "#A3E635" },
  ];

  return (
    <div className="border-b-[3px] border-black bg-[#FFFDF5] p-4 sm:p-5">
      <div className="mb-3 flex items-center justify-between font-mono text-[11px] font-bold uppercase">
        <span>exoplanet_ai_platform</span>
        <span className="border-2 border-black bg-[#FFDB58] px-2 py-0.5 font-black">
          NASA Space Apps Global Nominee
        </span>
      </div>
      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
        {highlights.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.label}
              style={{ backgroundColor: item.color }}
              className="neo-box-sm flex flex-col items-center justify-center gap-1 px-2 py-3 text-center"
            >
              <Icon className="h-5 w-5" strokeWidth={2.4} />
              <span className="text-lg font-black leading-none tracking-tight">
                {item.value}
              </span>
              <span className="font-mono text-[10px] font-black uppercase">
                {item.label}
              </span>
              <span className="font-mono text-[10px] font-bold text-black/75">
                {item.sub}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function FraudPipelinePreview() {
  const steps = [
    { label: "Raw Data", icon: Database, color: "#FFFFFF" },
    { label: "Preprocess", icon: BarChart3, color: "#FFDB58" },
    { label: "ML Model", icon: BrainCircuit, color: "#69D2E7" },
    { label: "Fraud Alert", icon: ShieldAlert, color: "#FF90E8" },
  ];

  return (
    <div className="border-b-[3px] border-black bg-[#FFFDF5] p-4 sm:p-5">
      <div className="mb-3 flex items-center justify-between font-mono text-[11px] font-bold uppercase">
        <span>ml_pipeline.ipynb</span>
        <span className="border-2 border-black bg-[#A3E635] px-2 py-0.5">
          Classification
        </span>
      </div>
      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
        {steps.map((step, i) => {
          const Icon = step.icon;
          return (
            <div key={step.label} className="relative flex flex-col items-center">
              <div
                style={{ backgroundColor: step.color }}
                className="neo-box-sm flex w-full flex-col items-center justify-center gap-1.5 py-3 px-2 text-center"
              >
                <Icon className="h-5 w-5" strokeWidth={2.4} />
                <span className="font-mono text-[10px] font-black uppercase">
                  {step.label}
                </span>
              </div>
              {i < steps.length - 1 ? (
                <ArrowRight
                  className="pointer-events-none absolute -right-2.5 top-1/2 z-10 hidden h-4 w-4 -translate-y-1/2 bg-[#FFFDF5] sm:block"
                  strokeWidth={3}
                />
              ) : null}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function PasswordCheckerWidget() {
  const [password, setPassword] = useState("");
  const [visible, setVisible] = useState(false);

  const checks = [
    { label: "8+ chars", passed: password.length >= 8 },
    { label: "Uppercase", passed: /[A-Z]/.test(password) },
    { label: "Lowercase", passed: /[a-z]/.test(password) },
    { label: "Number", passed: /[0-9]/.test(password) },
    { label: "Symbol", passed: /[^A-Za-z0-9]/.test(password) },
  ];

  const score = checks.filter((c) => c.passed).length;

  let status = { label: "EMPTY", color: "#FFFFFF", barColor: "#E5E7EB" };
  if (password.length > 0 && score <= 2) {
    status = { label: "WEAK", color: "#FF8A5B", barColor: "#FF8A5B" };
  } else if (score === 3 || score === 4) {
    status = { label: "MEDIUM", color: "#FFDB58", barColor: "#FFDB58" };
  } else if (score === 5) {
    status = { label: "STRONG", color: "#A3E635", barColor: "#A3E635" };
  }

  return (
    <div className="border-b-[3px] border-black bg-[#FFFDF5] p-4 sm:p-5">
      <div className="mb-3 flex items-center justify-between font-mono text-[11px] font-bold uppercase">
        <span className="inline-flex items-center gap-1.5">
          <Lock className="h-3.5 w-3.5" strokeWidth={2.75} />
          Try Live Demo
        </span>
        <span
          style={{ backgroundColor: status.color }}
          className="border-2 border-black px-2 py-0.5 font-black"
        >
          {status.label}
        </span>
      </div>

      <div className="flex gap-2">
        <div className="relative flex-1">
          <input
            type={visible ? "text" : "password"}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Type a sample password..."
            aria-label="Test password strength"
            className="w-full border-[2.5px] border-black bg-white py-2 pr-10 pl-3 font-mono text-xs font-bold placeholder:text-black/45 focus:bg-[#FFDB58]/20 focus:outline-none"
          />
          <button
            type="button"
            onClick={() => setVisible((v) => !v)}
            aria-label={visible ? "Hide password" : "Show password"}
            className="absolute top-1/2 right-2 -translate-y-1/2 cursor-pointer p-1 text-black/80 hover:text-black"
          >
            {visible ? (
              <EyeOff className="h-4 w-4" strokeWidth={2.5} />
            ) : (
              <Eye className="h-4 w-4" strokeWidth={2.5} />
            )}
          </button>
        </div>
      </div>

      {/* Strength Bar */}
      <div className="mt-2.5 grid grid-cols-5 gap-1.5">
        {[1, 2, 3, 4, 5].map((segment) => (
          <div
            key={segment}
            style={{
              backgroundColor:
                segment <= score ? status.barColor : "#FFFFFF",
            }}
            className="h-2.5 border-2 border-black transition-colors duration-150"
          />
        ))}
      </div>

      {/* Regex Rule Pills */}
      <div className="mt-2.5 flex flex-wrap gap-1.5">
        {checks.map((check) => (
          <span
            key={check.label}
            className={`inline-flex items-center gap-1 border-2 border-black px-1.5 py-0.5 font-mono text-[10px] font-bold ${
              check.passed ? "bg-[#A3E635]" : "bg-white text-black/60"
            }`}
          >
            {check.passed ? (
              <Check className="h-3 w-3" strokeWidth={3} />
            ) : (
              <X className="h-3 w-3" strokeWidth={2.5} />
            )}
            {check.label}
          </span>
        ))}
      </div>
    </div>
  );
}

export function ProjectsSection() {
  return (
    <section
      id="projects"
      className="border-y-[4px] border-black bg-[#69D2E7]/35 py-14 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Heading */}
        <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="neo-box-sm inline-flex items-center gap-1.5 bg-[#FF8A5B] px-3 py-1 font-mono text-xs font-bold uppercase tracking-widest">
              <FolderKanban className="h-3.5 w-3.5" strokeWidth={2.75} />
              Featured Work
            </span>
            <h2 className="mt-3 text-4xl font-black uppercase tracking-tight sm:text-5xl">
              Selected Projects
            </h2>
          </div>
          <p className="max-w-sm font-mono text-xs font-bold uppercase text-black/75">
            Practical builds across AI, space tech &amp; cybersecurity.
          </p>
        </div>

        {/* Project Cards Grid */}
        <div className="grid gap-7 lg:grid-cols-2">
          {PROJECTS.map((project) => (
            <article
              key={project.id}
              className={`neo-box-lg neo-card-hover flex flex-col overflow-hidden bg-white ${
                project.type === "exoplanet" ? "lg:col-span-2" : ""
              }`}
            >
              {/* Top Window Strip */}
              <div
                style={{ backgroundColor: project.accent }}
                className="flex items-center justify-between border-b-[3px] border-black px-5 py-3.5"
              >
                <div className="flex items-center gap-3">
                  <span className="border-2 border-black bg-black px-2 py-0.5 font-mono text-xs font-black text-white">
                    #{project.number}
                  </span>
                  <span className="inline-flex items-center gap-1 border-2 border-black bg-white px-2 py-0.5 font-mono text-[11px] font-black uppercase">
                    {project.type === "exoplanet" ? (
                      <Rocket className="h-3.5 w-3.5" strokeWidth={2.5} />
                    ) : project.type === "fraud" ? (
                      <ShieldCheck className="h-3.5 w-3.5" strokeWidth={2.5} />
                    ) : (
                      <KeyRound className="h-3.5 w-3.5" strokeWidth={2.5} />
                    )}
                    {project.badge}
                  </span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="h-3 w-3 border-2 border-black bg-white" />
                  <span className="h-3 w-3 border-2 border-black bg-black" />
                </div>
              </div>

              {/* Interactive / Visual Preview Header */}
              {project.type === "exoplanet" ? (
                <ExoplanetPreview />
              ) : project.type === "fraud" ? (
                <FraudPipelinePreview />
              ) : (
                <PasswordCheckerWidget />
              )}

              {/* Content Body */}
              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h3 className="text-2xl font-black uppercase tracking-tight sm:text-3xl">
                      {project.title}
                    </h3>
                    <p className="mt-1 font-mono text-xs font-bold uppercase tracking-wider text-black/65">
                      {project.subtitle}
                    </p>
                  </div>
                  {project.link ? (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="neo-btn inline-flex shrink-0 items-center gap-1.5 bg-[#FFDB58] px-3.5 py-2 font-mono text-xs font-black uppercase"
                    >
                      {project.linkLabel ?? "Live Site"}
                      <ExternalLink className="h-3.5 w-3.5" strokeWidth={2.75} />
                    </a>
                  ) : null}
                </div>

                <ul className="mt-4 space-y-2.5">
                  {project.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-2.5 text-sm font-semibold leading-snug sm:text-base"
                    >
                      <span
                        style={{ backgroundColor: project.accent }}
                        className="mt-1.5 h-2.5 w-2.5 shrink-0 border-2 border-black"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                {/* Tech Stack Badges */}
                <div className="mt-auto flex flex-wrap gap-2 pt-6">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="border-2 border-black bg-[#FFFDF5] px-2.5 py-1 font-mono text-xs font-bold shadow-[2px_2px_0px_0px_#000]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
