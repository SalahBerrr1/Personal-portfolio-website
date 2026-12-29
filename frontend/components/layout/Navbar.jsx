"use client";

import { useState, useCallback, useMemo, useEffect, useRef } from "react";
import { Link as ScrollLink } from "react-scroll";
import Link from "next/link";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { profile } from "@/data/profile";

export default function Navbar() {
  const [activeSection, setActiveSection] = useState("hero");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const navRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
      if (window.scrollY < 120) {
        setActiveSection("hero");
      }
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;

    const handleClickOutside = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setMobileOpen(false);
      }
    };
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setMobileOpen(false);
    };

    document.addEventListener("mousedown", handleClickOutside);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [mobileOpen]);

  const handleSetActive = useCallback((to) => {
    setActiveSection(to);
  }, []);

  const scrollProps = useMemo(
    () => ({
      smooth: true,
      duration: 600,
      offset: -84,
      spy: true,
      onSetActive: handleSetActive,
    }),
    [handleSetActive]
  );

  return (
    <nav
      ref={navRef}
      role="navigation"
      aria-label="Primary navigation"
      className="fixed top-0 left-0 w-full z-50 px-4 sm:px-6 md:px-12 lg:px-28 xl:px-32 2xl:px-44 pt-3 sm:pt-4 flex justify-center transition-all duration-300 motion-reduce:transition-none"
    >
      <div
        className={`flex items-center justify-between h-16 w-full px-5 sm:px-6 rounded-2xl transition-all duration-300 motion-reduce:transition-none ${isScrolled
          ? "bg-black/80 backdrop-blur-xl border border-white/15 shadow-[0_8px_32px_rgba(0,0,0,0.65)]"
          : "bg-black/35 backdrop-blur-md border border-white/10"
          }`}
      >
        {/* Left: Name */}
        <ScrollLink
          to="hero"
          smooth={true}
          duration={600}
          className="text-xs sm:text-sm font-bold uppercase tracking-[0.1em] text-white hover:text-neutral-300 transition-colors cursor-pointer min-w-0 truncate"
          tabIndex={0}
          aria-label="Navigate to Home"
        >
          {profile.name}
        </ScrollLink>

        {/* Center: Desktop Nav Links */}
        <ul className="hidden lg:flex items-center gap-1 p-1 rounded-xl bg-white/[0.03] border border-white/[0.07]">
          {profile.nav.links.map(({ id, label }) => {
            const isActive = activeSection === id;
            return (
              <li key={id}>
                <ScrollLink
                  to={id}
                  {...scrollProps}
                  className={`relative px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.1em] rounded-lg transition-all duration-200 motion-reduce:transition-none cursor-pointer select-none flex items-center ${isActive
                    ? "text-white bg-white/[0.14] shadow-[inset_0_1px_0_rgba(255,255,255,0.15)]"
                    : "text-neutral-400 hover:text-white hover:bg-white/[0.06]"
                    }`}
                  aria-label={`Navigate to ${label}`}
                >
                  {label}
                </ScrollLink>
              </li>
            );
          })}
        </ul>

        {/* Right: White View CV + Mobile Hamburger */}
        <div className="flex items-center gap-2.5 shrink-0">
          <Link
            href={profile.links.resumePdf}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={profile.nav.ctaLabel}
            className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white text-black hover:bg-neutral-200 text-xs font-bold uppercase tracking-[0.1em] transition-all duration-200 motion-reduce:transition-none active:scale-95"
          >
            <span>{profile.nav.ctaLabel}</span>
            <ArrowUpRight size={15} strokeWidth={2.25} aria-hidden="true" />
          </Link>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setMobileOpen((prev) => !prev);
            }}
            className="lg:hidden p-2 rounded-xl text-neutral-300 hover:text-white hover:bg-white/10 border border-white/15 transition-colors active:scale-95"
            aria-label="Toggle mobile menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileOpen && (
        <div className="lg:hidden absolute top-20 right-4 w-64 rounded-2xl border border-white/15 bg-black/95 backdrop-blur-xl shadow-2xl p-2.5 z-50">
          <div className="flex flex-col gap-1">
            {profile.nav.links.map(({ id, label }) => {
              const isActive = activeSection === id;
              return (
                <ScrollLink
                  key={id}
                  to={id}
                  onClick={() => setTimeout(() => setMobileOpen(false), 100)}
                  {...scrollProps}
                  className={`w-full px-3.5 py-2.5 text-xs font-bold uppercase tracking-[0.1em] rounded-xl cursor-pointer select-none flex items-center justify-between transition-colors ${isActive
                    ? "text-white bg-white/[0.12]"
                    : "text-neutral-400 hover:text-white hover:bg-white/[0.06]"
                    }`}
                  aria-label={`Navigate to ${label}`}
                >
                  <span>{label}</span>
                  {isActive && <span className="w-1.5 h-1.5 rounded-full bg-white" />}
                </ScrollLink>
              );
            })}
          </div>

          <div className="mt-2.5 pt-2.5 border-t border-white/10">
            <Link
              href={profile.links.resumePdf}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-white text-black hover:bg-neutral-200 text-xs font-bold uppercase tracking-[0.1em] transition-colors"
            >
              <span>{profile.nav.ctaLabel}</span>
              <ArrowUpRight size={15} strokeWidth={2.25} aria-hidden="true" />
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
