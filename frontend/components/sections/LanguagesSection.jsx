"use client";

import { Languages } from "lucide-react";
import { profile } from "@/data/profile";

const CEFR_LEVELS = ["A1", "A2", "B1", "B2", "C1", "C2"];

export default function LanguagesSection() {
  const items = profile.languages || [];

  if (items.length === 0) {
    return null;
  }

  return (
    <section
      id="languages-section"
      className="relative w-full px-6 py-20 grid content-center gap-8"
      aria-label="Languages"
    >
      {/* Header */}
      <header className="w-full space-y-3 text-start">
        <Languages className="w-5 h-5 text-white/80" aria-hidden="true" />
        <h2 className="text-4xl lg:text-5xl xl:text-6xl font-bold tracking-tight text-white">
          {profile.languagesTitle || "Languages"}
        </h2>
      </header>

      {/* 3 Columns Desktop, 1 Column Mobile */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 w-full">
        {items.map((lang) => {
          const normalizedCefr = (lang.cefr || "").trim().toUpperCase();
          const filledCount = normalizedCefr
            ? CEFR_LEVELS.indexOf(normalizedCefr) + 1
            : 0;

          return (
            <article
              key={lang.name}
              className="flex flex-col justify-between gap-5 p-6 rounded-2xl bg-black/65 backdrop-blur-xl border border-white/15 hover:border-white/50 shadow-[0_12px_36px_rgba(0,0,0,0.5)] transition-colors duration-300"
            >
              {/* Language Name + Level Badge */}
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
                  {lang.name}
                </h3>
                <span className="shrink-0 px-2.5 py-1 rounded-md bg-white/[0.08] border border-white/20 text-xs font-semibold text-white">
                  {lang.level}
                </span>
              </div>

              {/* A1–C2 6-Box Proficiency Bar */}
              <div
                className="grid grid-cols-6 gap-1.5 w-full"
                role="meter"
                aria-label={`${lang.name} proficiency level`}
                aria-valuemin={0}
                aria-valuemax={6}
                aria-valuenow={filledCount}
                aria-valuetext={lang.level}
              >
                {CEFR_LEVELS.map((step, index) => {
                  const isFilled = index < filledCount;
                  return (
                    <div
                      key={step}
                      className={`h-8 rounded-md flex items-center justify-center text-[11px] font-mono transition-colors ${isFilled
                          ? "bg-white text-black font-bold"
                          : "bg-white/[0.04] border border-white/15 text-neutral-500"
                        }`}
                    >
                      {step}
                    </div>
                  );
                })}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
