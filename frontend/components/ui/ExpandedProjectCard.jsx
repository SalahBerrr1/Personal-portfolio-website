"use client";
import React, { useMemo, memo, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import LazyMediaContent from "./LazyMedia";
import useCachedImages from "@/frontend/lib/hooks/useCachedImages";
import { Gitlab, ExternalLink, X, LinkedinIcon } from "lucide-react";
import Image from "next/image";

const ExpandedProjectCard = memo(({ project, onClose, toolsMap }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [mounted, setMounted] = useState(false);

  // Mount portal target
  useEffect(() => {
    setMounted(true);
  }, []);

  // Cache tool icons
  const toolsList = useMemo(() => {
    if (!project.projTechStack || !toolsMap) return [];
    return project.projTechStack
      .map((techId) => {
        const tool = toolsMap[techId];
        if (!tool) return null;
        return { id: techId, name: tool.toolName, imageUrl: tool.toolImageUrl };
      })
      .filter(Boolean);
  }, [project.projTechStack, toolsMap]);

  const { items: cachedTools, isLoading: isLoadingTools } = useCachedImages(
    toolsList,
    "imageUrl",
    { fallbackUrl: "/images/tool.webp", forceRefresh: false, maxWidth: 100 }
  );

  // Scroll lock + entrance animation
  useEffect(() => {
    const original = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const t = setTimeout(() => setIsVisible(true), 16);
    return () => {
      document.body.style.overflow = original;
      clearTimeout(t);
    };
  }, []);

  // Keyboard close
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && handleClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const handleClose = () => {
    setIsVisible(false);
    setTimeout(onClose, 320);
  };

  /* ─── Tech stack badges ─── */
  const techStack = useMemo(() => {
    if (isLoadingTools) {
      return Array.from({ length: 4 }).map((_, i) => (
        <div
          key={i}
          className="w-8 h-8 rounded-md bg-white/10 animate-pulse border border-white/10"
        />
      ));
    }
    return cachedTools.map((tool, idx) => (
      <li key={`${tool.id}-${idx}`}
        className={`relative group transition-all duration-500 ${isVisible ? "opacity-100 translate-y-0 scale-100" : "opacity-0 translate-y-3 scale-75"}`}
        style={{ transitionDelay: `${380 + idx * 70}ms` }}
      >
        {/* Hover glow */}
        <div className="absolute inset-0 bg-white rounded-md blur-sm opacity-0 group-hover:opacity-20 transition-opacity duration-300" />
        <Image width={100} height={100} src={tool.cachedImageUrl} alt={tool.name} loading="lazy" className="w-8 h-8 object-contain bg-white border border-white/20 rounded-md group-hover:border-white/60 group-hover:scale-110 transition-all duration-300 filter brightness-90 contrast-110" />
        {/* Tooltip */}
        <span className="absolute left-1/2 -translate-x-1/2 -top-7 px-2 py-1 bg-black border border-white/20 text-white text-[10px] font-mono tracking-wide rounded opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap pointer-events-none shadow-xl">
          {tool.name}
        </span>
      </li>
    ));
  }, [cachedTools, isLoadingTools, isVisible]);

  /* ─── Category pills ─── */
  const categories = useMemo(() => {
    const cats = Array.isArray(project.projCategory)
      ? project.projCategory
      : [project.projCategory];
    return cats.map((cat, i) => (
      <span
        key={i}
        className={`px-3 py-0.5 text-sm font-bold tracking-widest uppercase text-black bg-white border border-white/80 rounded-sm transition-all duration-500 ${isVisible ? "opacity-100 scale-100" : "opacity-0 scale-75"
          }`}
        style={{ transitionDelay: `${560 + i * 90}ms` }}
      >
        {cat}
      </span>
    ));
  }, [project.projCategory, isVisible]);

  const hasLiveDemo =
    project.projLiveDemoLink &&
    !["#", "demoLink1"].includes(project.projLiveDemoLink);
  const hasSourceCode =
    project.projSourceCodeLink &&
    !["#", "sourcelink1"].includes(project.projSourceCodeLink);
  const hasLinkedInLink =
    project.projLinkedInLink &&
    !["#", "linkedinlink1"].includes(project.projLinkedInLink);
  /* ─── Modal markup ─── */
  const modal = (
    <div role="dialog" aria-modal="true" aria-labelledby="project-title" className={`fixed inset-0 z-[9999] flex items-center justify-center p-4 sm:p-6 transition-all duration-320 ${isVisible ? "bg-black/75 backdrop-blur-sm" : "bg-black/0 backdrop-blur-none pointer-events-none"}`} onClick={handleClose}>
      {/* ─── Card ─── */}
      <article className={`relative w-full max-w-4xl max-h-[88vh] bg-[#0a0a0a] border border-white/15 rounded-3xl shadow-[0_0_0_1px_rgba(255,255,255,0.06),0_40px_80px_rgba(0,0,0,0.9)] flex flex-col overflow-hidden transition-all duration-320 ease-out ${isVisible ? "opacity-100 scale-100 translate-y-0" : "opacity-0 scale-95 translate-y-6"}`} onClick={(e) => e.stopPropagation()}>
        {/* Corner accents – pure CSS editorial touch */}
        <span className="absolute top-0 left-0 w-5 h-5 border-t border-l border-white/40 pointer-events-none" />
        <span className="absolute top-0 right-0 w-5 h-5 border-t border-r border-white/40 pointer-events-none" />
        <span className="absolute bottom-0 left-0 w-5 h-5 border-b border-l border-white/40 pointer-events-none" />
        <span className="absolute bottom-0 right-0 w-5 h-5 border-b border-r border-white/40 pointer-events-none" />

        {/* ─── Header ─── */}
        <header className={`shrink-0 border-b border-white/10 bg-[#0a0a0a] px-6 pt-7 pb-5 md:px-10 transition-all duration-500 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-3"}`} style={{ transitionDelay: "80ms" }}>
          <div className="flex items-center justify-between mb-4">
            {/* Title + tagline */}
            <h1 id="project-title" className="text-2xl sm:text-3xl md:text-[2.6rem] font-bold leading-tight text-white tracking-tight mb-1">{project.projTitle}</h1>
            <button onClick={handleClose} aria-label="Close" className="group flex items-center justify-center w-8 h-8 border border-white/15 rounded-sm text-white/40 hover:text-white hover:border-white/50 hover:bg-white/5 transition-all duration-200">
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
          <p className="text-white/40 text-sm md:text-base italic tracking-wide">"{project.projTagLine}"</p>

          {/* Divider rule */}
          <div className="mt-5 h-px bg-gradient-to-r from-white/30 via-white/10 to-transparent" />

          {/* CTA row */}
          <div className={`flex flex-wrap items-center gap-3 mt-4 transition-all duration-500 ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-4"}`} style={{ transitionDelay: "220ms" }}>
            {hasLiveDemo && (
              <a href={project.projLiveDemoLink} target="_blank" rel="noopener noreferrer" className="group relative inline-flex items-center gap-2 px-4 py-2 bg-white text-black text-xs font-mono font-bold tracking-widest uppercase rounded-sm overflow-hidden transition-all duration-300 hover:bg-white/85">
                <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                Live Demo
                {/* shimmer */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-black/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-600" />
              </a>
            )}
            {hasSourceCode && (
              <a href={project.projSourceCodeLink} target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-2 px-4 py-2 bg-transparent text-white text-xs font-mono font-bold tracking-widest uppercase border border-white/25 rounded-sm transition-all duration-300 hover:bg-white/6 hover:border-white/50">
                <Gitlab className="w-3.5 h-3.5 shrink-0" />
                Source Code
              </a>
            )}
            {hasLinkedInLink && (
              <a href={project.projLinkedInLink} target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-2 px-4 py-2 bg-transparent text-white text-xs font-mono font-bold tracking-widest uppercase border border-white/25 rounded-sm transition-all duration-300 hover:bg-white/6 hover:border-white/50">
                <LinkedinIcon className="w-3.5 h-3.5 shrink-0" />
                LinkedIn
              </a>
            )}
          </div>
        </header>

        {/* ─── Scrollable Body ─── */}
        <main className="relative flex-1 overflow-y-auto custom-scrollbar px-6 py-6 md:px-10 space-y-6">
          {/* Tech Stack */}
          {cachedTools.length > 0 && (
            <section>
              <p className="text-[10px] font-mono tracking-[0.22em] uppercase text-white/30 mb-3">
                Tech Stack
              </p>
              <ul className="flex flex-wrap items-center gap-2.5">{techStack}</ul>
            </section>
          )}

          {/* Categories */}
          {Array.isArray(project.projCategory) && project.projCategory.length > 0 && (
            <section className={`flex flex-wrap items-center gap-2 transition-all duration-500 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3"}`} style={{ transitionDelay: "460ms" }}>
              <p className="text-[10px] font-mono tracking-[0.22em] uppercase text-white/30 w-full mb-1">
                Categorie(s)
              </p>
              {categories}
            </section>
          )}

          {project.projPeriod && (
            <section>
              <p className="text-[10px] font-mono tracking-[0.22em] uppercase text-white/30 mb-3">Started in.. Ended in..</p>
              <p className="text-sm font-bold tracking-[0.22em] uppercase text-white">{project.projPeriod}</p>
            </section>
          )}

          {/* Description */}
          <section className={`border border-white/8 bg-white/[0.03] rounded-sm p-5 md:p-6 transition-all duration-600 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"}`} style={{ transitionDelay: "640ms" }}>
            <p className="text-white/70 text-sm md:text-[0.9375rem] leading-relaxed tracking-wide">{project.projDescription}</p>
          </section>

          {/* Media */}
          <section className={`w-full transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`} style={{ transitionDelay: "800ms" }}>
            <div className="h-px bg-gradient-to-r from-white/20 via-white/8 to-transparent mb-6" />
            <LazyMediaContent project={project} />
          </section>
        </main>
      </article>
    </div>
  );

  // ─── createPortal: renders above EVERYTHING, bypasses any parent overflow ───
  if (!mounted) return null;
  return createPortal(modal, document.body);
});

ExpandedProjectCard.displayName = "ExpandedProjectCard";
export default ExpandedProjectCard;