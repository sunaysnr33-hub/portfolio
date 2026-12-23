"use client";

import { useState } from "react";
import { Zap } from "lucide-react";
import {
  SKILLS,
  SKILL_CATEGORIES,
  type SkillCategory,
  type SkillItem,
} from "@/data/portfolio";
import { SkillIcon } from "./SkillIcon";

const TOP_ROW_SKILLS = SKILLS.slice(0, 14);
const BOTTOM_ROW_SKILLS = SKILLS.slice(12);

function MarqueeSkillBox({ skill }: { skill: SkillItem }) {
  return (
    <div
      style={{ backgroundColor: skill.color }}
      className="neo-box group mr-5 flex shrink-0 items-center gap-3 px-4 py-3 transition-transform duration-150 hover:-translate-y-1 hover:-rotate-2"
    >
      <div className="flex h-11 w-11 items-center justify-center border-[2.5px] border-black bg-white transition-transform duration-150 group-hover:scale-105">
        <SkillIcon iconKey={skill.iconKey} className="h-6 w-6 text-black" />
      </div>
      <div className="flex flex-col leading-tight">
        <span className="text-base font-black whitespace-nowrap">
          {skill.name}
        </span>
        <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-black/75">
          {skill.tag}
        </span>
      </div>
    </div>
  );
}

export function SkillsSection() {
  const [activeCategory, setActiveCategory] = useState<"All" | SkillCategory>(
    "All"
  );

  const filteredSkills =
    activeCategory === "All"
      ? SKILLS
      : SKILLS.filter((skill) => skill.category === activeCategory);

  return (
    <section id="skills" className="py-14 sm:py-20">
      {/* Full-Bleed Animated Flowing Skills Banner */}
      <div className="marquee-container relative border-y-[4px] border-black bg-[#FFDB58] py-7 sm:py-9">
        <div className="mx-auto mb-5 flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 sm:px-6">
          <div className="flex items-center gap-2.5">
            <span className="neo-box-sm flex h-8 w-8 items-center justify-center bg-black text-[#FFDB58]">
              <Zap className="h-4 w-4 fill-current" />
            </span>
            <h2 className="text-2xl font-black uppercase tracking-tight sm:text-3xl">
              Tech Stack &amp; Skills
            </h2>
          </div>
          <span className="border-2 border-black bg-white px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider">
            Hover banner to pause
          </span>
        </div>

        {/* Row 1: Flows Left */}
        <div className="overflow-hidden py-2">
          <div className="marquee-track-left">
            {[...TOP_ROW_SKILLS, ...TOP_ROW_SKILLS].map((skill, idx) => (
              <MarqueeSkillBox
                key={`row1-${skill.name}-${idx}`}
                skill={skill}
              />
            ))}
          </div>
        </div>

        {/* Row 2: Flows Right */}
        <div className="mt-2 overflow-hidden py-2">
          <div className="marquee-track-right">
            {[...BOTTOM_ROW_SKILLS, ...BOTTOM_ROW_SKILLS].map((skill, idx) => (
              <MarqueeSkillBox
                key={`row2-${skill.name}-${idx}`}
                skill={skill}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Interactive Filterable Skills Grid */}
      <div className="mx-auto mt-12 max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="neo-box-sm inline-block bg-[#69D2E7] px-2.5 py-0.5 font-mono text-[11px] font-bold uppercase tracking-widest">
              Skill Matrix
            </span>
            <h3 className="mt-2 text-2xl font-black uppercase tracking-tight sm:text-3xl">
              Browse by Category
            </h3>
          </div>

          <div className="flex flex-wrap gap-2">
            {SKILL_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`neo-btn cursor-pointer px-3.5 py-1.5 font-mono text-xs font-black uppercase tracking-wide ${
                    isActive
                      ? "bg-black text-[#FFDB58] shadow-none translate-x-[2px] translate-y-[2px]"
                      : "bg-white text-black hover:bg-[#A3E635]"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Cards Grid */}
        <div className="mt-6 grid grid-cols-2 gap-3.5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {filteredSkills.map((skill) => (
            <div
              key={skill.name}
              className="neo-box neo-card-hover flex flex-col justify-between bg-white p-3.5"
            >
              <div className="flex items-start justify-between gap-2">
                <div
                  style={{ backgroundColor: skill.color }}
                  className="flex h-11 w-11 items-center justify-center border-[2.5px] border-black"
                >
                  <SkillIcon iconKey={skill.iconKey} className="h-5 w-5" />
                </div>
                <span className="border-2 border-black bg-[#FFFDF5] px-1.5 py-0.5 font-mono text-[9px] font-bold uppercase">
                  {skill.tag}
                </span>
              </div>
              <div className="mt-3">
                <p className="text-sm font-black leading-snug sm:text-base">
                  {skill.name}
                </p>
                <p className="font-mono text-[10px] font-bold uppercase text-black/60">
                  {skill.category}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
