"use client";

import { profile } from "@/data/profile";

const LEVEL_PERCENT_FALLBACK = {
  NATIVE: 100,
  C2: 100,
  C1: 83,
  B2: 67,
  B1: 50,
  A2: 33,
  A1: 17,
};

export default function AboutSidebar({ cachedTools = [] }) {
  const items = profile.languages || [];
  const education = profile.education;

  if (items.length === 0 && !education && cachedTools.length === 0) {
    return null;
  }

  return (
    <aside
      id="about-sidebar"
      className="relative w-full h-full flex flex-col justify-between gap-6"
      aria-label="Languages, Education, Bio, and Tools"
    >
      {/* Languages + Education: side-by-side 2 columns on < lg, stacked on lg+ */}
      {(items.length > 0 || education) && (
        <div className="w-full grid grid-cols-2 gap-4 sm:gap-6 items-start lg:flex lg:flex-col lg:gap-6">
          {items.length > 0 && (
            <div className="w-full min-w-0 space-y-3.5 sm:space-y-5">
              <h2 className="text-xs font-bold uppercase tracking-[0.1em] text-neutral-400">
                {profile.languagesTitle || "Languages"}
              </h2>

              <ul className="space-y-3 sm:space-y-3.5">
                {items.map((lang, index) => {
                  const percent =
                    typeof lang.percent === "number"
                      ? Math.max(0, Math.min(100, lang.percent))
                      : LEVEL_PERCENT_FALLBACK[(lang.level || "").toUpperCase()] ?? 0;

                  return (
                    <li
                      key={lang.name}
                      className="grid grid-cols-[54px_1fr_44px] sm:grid-cols-[72px_1fr_54px] items-center gap-1.5 sm:gap-3"
                    >
                      <span className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.1em] text-white truncate">
                        {lang.name}
                      </span>

                      <div
                        className="h-1.5 w-full rounded-full bg-neutral-800 overflow-hidden"
                        role="meter"
                        aria-label={`${lang.name} proficiency`}
                        aria-valuemin={0}
                        aria-valuemax={100}
                        aria-valuenow={percent}
                        aria-valuetext={lang.level}
                      >
                        <div
                          className="relative h-full rounded-full bg-white/75 overflow-hidden"
                          style={{ width: `${percent}%` }}
                        >
                          <div
                            aria-hidden="true"
                            className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent animate-shimmer motion-reduce:animate-none"
                            style={{ animationDelay: `${index * 0.4}s` }}
                          />
                        </div>
                      </div>

                      <span className="text-[10px] sm:text-xs font-bold uppercase tracking-[0.1em] text-neutral-400 text-right">
                        {lang.level}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}

          {education && (
            <div className="w-full min-w-0 pl-4 border-l border-white/10 lg:pl-0 lg:border-l-0 lg:pt-6 lg:border-t lg:border-white/10 space-y-2.5 sm:space-y-3 text-left">
              <h2 className="text-xs font-bold uppercase tracking-[0.1em] text-neutral-400">
                {education.title || "Education"}
              </h2>
              <div className="space-y-1 sm:space-y-1.5">
                {education.degree && (
                  <p className="text-xs sm:text-sm font-normal text-white leading-[1.7]">
                    {education.degree}
                  </p>
                )}
                {education.institution && (
                  <p className="text-xs sm:text-sm font-normal text-neutral-300 leading-[1.7]">
                    {education.institution}
                  </p>
                )}
                {education.period && (
                  <p className="text-[11px] sm:text-xs font-normal text-neutral-400 pt-0.5 leading-[1.7]">
                    {education.period}
                  </p>
                )}
              </div>
            </div>
          )}
        </div>
      )}

      {profile.description && (
        <p className="w-full pt-6 border-t border-white/10 text-xs sm:text-sm font-normal text-neutral-400 leading-[1.7] text-justify">
          {profile.description}
        </p>
      )}

      {cachedTools.length > 0 && (
        <section
          className="overflow-hidden rounded-lg whitespace-nowrap w-full py-2 border-[1px] border-white"
          aria-label="List of tools"
          role="list"
        >
          <article
            className="inline-flex gap-2.5 animate-scroll-reverse"
            style={{ animationDuration: `${cachedTools.length * 1.5}s` }}
          >
            {/* First set of tools */}
            {cachedTools.map((tool, index) => (
              <div
                key={`tool-1-${index}`}
                role="img"
                aria-label={`${tool.toolName || tool.name} icon`}
                className="rounded-md w-[38px] h-[38px] bg-gray-100 border-[1px] border-white flex items-center justify-center p-1 transition-all duration-500 ease-out group hover:scale-[1.3] hover:bg-black flex-shrink-0"
              >
                <img
                  src={tool.cachedImageUrl}
                  alt={`${tool.name} icon`}
                  loading="lazy"
                  className="w-full h-full object-contain group-hover:opacity-[0.3] transition-opacity duration-300"
                />
                <span className="text-xs text-emerald-950 bg-gray-100 p-1 rounded-sm absolute hidden group-hover:block shadow-[0_0_10px_#000000]">
                  {tool.name}
                </span>
              </div>
            ))}
            {/* Duplicate set for seamless loop */}
            {cachedTools.map((tool, index) => (
              <div
                key={`tool-2-${index}`}
                role="img"
                aria-label={`${tool.toolName || tool.name} icon`}
                className="rounded-md w-[38px] h-[38px] bg-gray-100 border-[1px] border-white flex items-center justify-center p-1 transition-all duration-500 ease-out group hover:scale-[1.3] hover:bg-black flex-shrink-0"
              >
                <img
                  src={tool.cachedImageUrl}
                  alt={`${tool.name} icon`}
                  loading="lazy"
                  className="w-full h-full object-contain group-hover:opacity-[0.3] transition-opacity duration-300"
                />
                <span className="text-xs text-emerald-950 bg-gray-100 p-1 rounded-sm absolute hidden group-hover:block shadow-[0_0_10px_#000000]">
                  {tool.name}
                </span>
              </div>
            ))}
          </article>
        </section>
      )}
    </aside>
  );
}
