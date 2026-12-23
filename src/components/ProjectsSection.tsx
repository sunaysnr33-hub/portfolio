"use client";

import {
  Activity,
  Ambulance,
  ArrowRight,
  BarChart3,
  BrainCircuit,
  Database,
  ExternalLink,
  FolderKanban,
  Gauge,
  HeartPulse,
  MessageSquareHeart,
  Orbit,
  Rocket,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { PROJECTS } from "@/data/portfolio";

function HealthConnectPreview() {
  const modules = [
    { label: "Symptom Triage", sub: "LLM + RAG Pipeline", icon: MessageSquareHeart, color: "#FF90E8" },
    { label: "Vitals Monitoring", sub: "IoT & MQTT Stream", icon: HeartPulse, color: "#A3E635" },
    { label: "Risk Forecasting", sub: "LSTM Time-Series", icon: Activity, color: "#69D2E7" },
    { label: "Emergency Response", sub: "Hospital & Dispatch", icon: Ambulance, color: "#FFDB58" },
  ];

  return (
    <div className="border-b-[3px] border-black bg-[#FFFDF5] p-4 sm:p-5">
      <div className="mb-3 flex items-center justify-between font-mono text-[11px] font-bold uppercase">
        <span>healthconnect_architecture</span>
        <span className="border-2 border-black bg-[#FF90E8] px-2 py-0.5 font-black">
          Multimodal AI Healthcare
        </span>
      </div>
      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
        {modules.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.label}
              style={{ backgroundColor: item.color }}
              className="neo-box-sm flex flex-col items-center justify-center gap-1 px-2 py-3 text-center"
            >
              <Icon className="h-5 w-5" strokeWidth={2.4} />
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
                project.type === "healthconnect" ? "lg:col-span-2" : ""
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
                    {project.type === "healthconnect" ? (
                      <HeartPulse className="h-3.5 w-3.5" strokeWidth={2.5} />
                    ) : project.type === "exoplanet" ? (
                      <Rocket className="h-3.5 w-3.5" strokeWidth={2.5} />
                    ) : (
                      <ShieldCheck className="h-3.5 w-3.5" strokeWidth={2.5} />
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
              {project.type === "healthconnect" ? (
                <HealthConnectPreview />
              ) : project.type === "exoplanet" ? (
                <ExoplanetPreview />
              ) : (
                <FraudPipelinePreview />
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
