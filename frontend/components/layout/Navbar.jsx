"use client";
import { useState, useCallback, useMemo, useEffect } from "react";
import { Link as ScrollLink } from "react-scroll";
import Link from "next/link";
import { ChevronDown, Menu, X, Linkedin, Phone, Github, Globe, Gitlab } from "lucide-react";
import useNavbarData from "@/frontend/lib/hooks/useNavbarData";
import LoadingError from "../ui/LoadingError";
import Image from "next/image";
import { NavbarSkeleton } from "../skeletons/Skeleton";

const NAV_ITEMS = [
  { id: "hero", label: "About" },
  { id: "media", label: "Media" },
  { id: "experience", label: "Experiences" },
  { id: "project", label: "Projects" },
  { id: "ready", label: "Contact" },
];

export default function Navbar() {
  const [activeSection, setActiveSection] = useState("hero");
  const [toggleSOCIAL, setToggleSOCIAL] = useState(false);
  const [toggleNAVS, setToggleNAVS] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { personal, isLoading, error } = useNavbarData();


  // Filtered SOCIAL_ITEMS - Only include items that have valid URLs
  const SOCIAL_ITEMS = useMemo(() => {
    if (!personal) return [];

    const items = [
      {
        label: "LinkedIn",
        href: personal?.linkdin,
        icon: Linkedin,
        isValid: (url) => url && url !== "#" && url !== ""
      },
      {
        label: "Github",
        href: personal?.github,
        icon: Github,
        isValid: (url) => url && url !== "#" && url !== ""
      },
      {
        label: "Behance",
        href: personal?.behance,
        icon: Globe,
        isValid: (url) => url && url !== "#" && url !== ""
      },
      {
        label: "Gitlab",
        href: personal?.gitlab,
        icon: Gitlab,
        isValid: (url) => url && url !== "#" && url !== ""
      },
      {
        label: "Whatsapp",
        href: personal?.whatsapp,
        icon: Phone,
        isValid: (url) => url && url !== "#" && url !== ""
      },
    ];

    // Filter out invalid items
    return items.filter(item => {
      if (item.label === "Gmail") {
        return item.isValid(personal.email);
      } else if (item.label === "Whatsapp") {
        return item.isValid(personal.whatsapp);
      } else if (item.label === "LinkedIn") {
        return item.isValid(personal.linkdin);
      } else if (item.label === "Behance") {
        return item.isValid(personal.behance);
      } else if (item.label === "Github") {
        return item.isValid(personal.github);
      } else if (item.label === "Gitlab") {
        return item.isValid(personal.gitlab);
      }
      return false;
    });
  }, [personal]);

  // Check if we should show the Connect button at all
  const hasSocialLinks = SOCIAL_ITEMS.length > 0;

  // Detect scroll for navbar background
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleSetActive = useCallback((to) => {
    setActiveSection(to);
  }, []);

  const scrollProps = useMemo(
    () => ({
      smooth: true,
      duration: 600,
      offset: -80,
      spy: true,
      onSetActive: handleSetActive,
    }),
    [handleSetActive]
  );

  const getLinkClassName = useCallback(
    (itemId) =>
      `cursor-pointer px-4 py-2 transition-all duration-300 text-sm relative group ${activeSection === itemId
        ? "text-white font-semibold bg-white/10"
        : "text-emerald-800 hover:text-gray-300"
      }`,
    [activeSection]
  );

  // Social Links Component -Desktop and Mobile:
  const SocialLinks = useMemo(
    () => (
      <ul className="absolute top-14 right-0 bg-black backdrop-blur-xl rounded-xl shadow-2xl p-2 z-50 border border-white/10 animate-fadeIn" role="menu">
        {SOCIAL_ITEMS.map((item) => {
          const Icon = item.icon;
          return (
            <li key={item.label}>
              <Link href={item.href} target="_blank" onClick={() => setToggleSOCIAL(false)} rel="noopener noreferrer" className="flex text-white items-center gap-3 p-3 hover:text-white hover:bg-white/5 transition-all duration-300 rounded-lg group" aria-label={`Link to ${item.label}`}>
                <div className={`p-2 shadow-[0_0_2px_#ffffff] rounded-lg group-hover:scale-110 transition-transform`}>
                  <Icon size={16} />
                </div>
                <span>{item.label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    ),
    [SOCIAL_ITEMS]
  );

  //Navigation items - Desktop:
  const NavItems = useMemo(() =>
    NAV_ITEMS.map(({ id, label }) => {
      const isActive = activeSection === id;
      return (
        <li key={id}>
          <ScrollLink to={id} {...scrollProps} className={['relative px-4 py-2 text-sm rounded-xl transition-all duration-200 cursor-pointer select-none flex items-center border-[1px]', isActive ? 'text-white font-bold bg-emerald-950/40 shadow-[0_0_10px_rgba(0,0,0,0.8)]  border-white border-[2px]' : 'text-neutral-400 font-normal hover:text-white border-white/10 hover:bg-emerald-700/5',].join(' ')} aria-label={`Navigate to ${label}`}>
            {label}
            <span className={`${isActive ? 'absolute bottom-1.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-white' : 'hidden'}`} />
          </ScrollLink>
        </li>
      );
    }),
    [scrollProps, getLinkClassName, activeSection]
  );
  const NavItemsMobile = useMemo(() =>
    NAV_ITEMS.map(({ id, label }) => {
      const isActive = activeSection === id;
      return (
        <ScrollLink key={id} to={id} onClick={() => setTimeout(() => setToggleNAVS(false), 100)} {...scrollProps} className={['relative w-full uppercase group hover:bg-white/10 px-4 py-2 text-sm rounded-xl cursor-pointer select-none flex items-center justify-between hover:scale-97 active:scale-90 duration-200 transition-all', isActive ? 'text-white font-bold bg-accent/7' : 'text-neutral-400 font-normal hover:text-white hover:bg-accent/6',].join(' ')} aria-label={`Navigate to ${label}`}>
          <span>{label}</span>
          <span className={`${isActive ? 'absolute left-2 w-1 h-1 rounded-full bg-white' : 'hidden'}`} />
          <span className={`text-xs transition-colors ${isActive ? 'hidden' : 'text-neutral-700 group-hover:text-white group-active:text-accent'}`}>→</span>
        </ScrollLink>
      );
    }),
    [scrollProps, getLinkClassName, activeSection]
  );


  if (isLoading) {
    return <NavbarSkeleton isScrolled={isScrolled} />;
  }

  if (error) {
    return <LoadingError error={error} />;
  }

  if (!personal) {
    return <div className="text-white">No contact data available</div>;
  }

  return (
    <nav role="navigation" aria-label="Primary navigation" className={`fixed top-0 left-0 p-4 w-full z-50 transition-all duration-700 opacity-100 grid content-center justify-items-center `}>
      <div className={`flex items-center justify-between h-20 w-full max-w-6xl px-6 rounded-2xl bg-black/70 backdrop-blur-md shadow-[0_0_5px_rgba(255,255,255,0.3)] border-[1px] border-white/50 transition-all duration-300 ${isScrolled ? 'placeholder-opacity-100 translate-y-0' : 'opacity-0 -translate-y-10'} `}>
        {/* Logo + Name*/}
        <article className="flex-shrink-0 flex items-center justify-start">
          <ScrollLink to="hero" smooth={true} duration={600} className="items-center gap-3 cursor-pointer hover:opacity-80 transition-opacity inline-flex group" tabIndex={0} aria-label="Navigate to Home">
            <div className="relative h-12 w-auto aspect-square rounded-lg overflow-hidden shadow-[0_0_7px_rgb(255,255,255,0.3)] group-hover:border-gray-200/60 transition-all duration-300">
              <Image src={'/images/selfiezoom.webp'} alt={`${personal.firstName} - Portfolio logo`} fill sizes="(max-width: 768px) 50vw, (max-width: 1200px) 100vw, 100vw" className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500" />
            </div>
            <span className="text-md uppercase md:text-xl font-bold bg-gradient-to-r from-white via-blue-100 to-cyan-100 bg-clip-text text-transparent">
              {personal.firstName}<br />{personal.lastName}
            </span>
          </ScrollLink>
        </article>

        {/* Desktop Navigation */}
        <ul className="hidden lg:flex items-center gap-1 flex-shrink-0">
          {NavItems}
        </ul>

        {/* Right Section */}
        <section className="flex items-center justify-end gap-2 flex-shrink-0">
          {/* Availability Indicator */}
          {personal.available && (
            <article className="flex items-center justify-center gap-1 sm:py-1 sm:px-2 rounded-lg backdrop-blur-sm border border-emerald-500/30 sm:bg-emerald-950/30 text-white font-bold ">
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-sm hidden sm:flex">
                Available
              </span>
            </article>
          )}

          {/* Desktop Social Links - Only show if we have social links */}
          {hasSocialLinks && (
            <article className="hidden sm:block relative">
              <button onClick={() => { setToggleSOCIAL(!toggleSOCIAL); if (toggleNAVS) setToggleNAVS(false); }} className={`flex items-center justify-center gap-0 bg-white text-black p-1 rounded-sm font-semibold text-sm  transition-all duration-300 ${toggleSOCIAL ? "opacity-60" : "opacity-100"} `} aria-label="Toggle social links" aria-expanded={toggleSOCIAL}>
                <span className="flex">Follow me</span>
                <ChevronDown strokeWidth={4} size={12} className={`transition-transform mt-1 duration-300 ${toggleSOCIAL ? "rotate-180" : ""}`} />
              </button>
              {toggleSOCIAL && SocialLinks}
            </article>
          )}

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center gap-3">
            {/* Hamburger Menu */}
            <button onClick={(e) => { e.stopPropagation(); setToggleNAVS(!toggleNAVS); if (toggleSOCIAL) setToggleSOCIAL(false); }} className={`p-2 active:scale-90 transition-all duration-200 text-white hover:bg-white/10 rounded-lg  ${toggleNAVS ? "opacity-60" : "opacity-100"} `} aria-label="Toggle mobile menu" aria-expanded={toggleNAVS}>
              {toggleNAVS ? <X size={16} strokeWidth={3} /> : <Menu size={16} strokeWidth={3} />}
            </button>
          </div>
        </section>
      </div>

      {/* Mobile Menu Dropdown */}
      {toggleNAVS && (
        <section className="mt-2 absolute right-4 top-24 rounded-2xl border border-white/8 bg-black/90 backdrop-blur-lg overflow-hidden shadow-[0_16px_28px_rgba(0,0,0,1)]">
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px rounded-t-2xl bg-linear-to-r from-transparent via-accent to-transparent" />
          <main className="w-full flex items-center px-5 p-3 justify-between h-full rounded-2xl bg-linear-to-r from-black via-accent/5 to-black">
            <div className="grid content-center justify-items-center w-full gap-1">
              {NavItemsMobile}
            </div>
          </main>
        </section>
      )}
    </nav>
  );
}