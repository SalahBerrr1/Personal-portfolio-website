"use client";
import { useState, useEffect, memo } from "react";
import { Heart, ArrowUp, Copyright, Sparkles, Mail, Phone, MapPin, Linkedin, Github, Globe, Coffee, Zap, Shield, Clock, Send, Gitlab, ArrowUpRight } from "lucide-react";
import useNavbarData from "@/frontend/lib/hooks/useNavbarData";
import useCachedImage from "@/frontend/lib/hooks/useCachedImage";
import Loading from "../ui/Loading";
import { Separator } from "../ui/UsedUis";
import Image from "next/image";
import { FooterSkeleton } from "../skeletons/Skeleton";

const linkCls = 'relative p-3 bg-black rounded-lg border border-white/30 transition-all duration-200 hover:scale-95  active:scale-90'

const ContentCard = memo(function ContentCard({ label, content }) {

  return (
    <div className="border-l-2 border-white pl-3">
      <p className="text-white text-md mb-1 uppercase font-bold">{label}</p>
      <p className="text-md">{content}</p>
    </div>
  );
});

export default function Footer() {
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [currentYear] = useState(new Date().getFullYear());
  const { personal, isLoading, error } = useNavbarData();

  // Handle scroll to top visibility
  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 500);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Handle scroll to top
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (isLoading) {
    return (
      <FooterSkeleton />
    );
  }

  if (error) {
    return (
      <footer className="w-full bg-gradient-to-b from-gray-900 to-black py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-gray-400">
          Unable to load footer content
        </div>
      </footer>
    );
  }

  if (!personal) {
    return null;
  }

  return (
    <footer id="footer" className="w-full px-28 grid content-center justify-items-center relative overflow-hidden bg-black/50 backdrop-blur-md border-t border-t-white pt-16 mt-10 pb-8">
      <div className="relative z-10 w-full grid content-center justify-items-center px-10 sm:px-6 lg:px-8 ">
        {/* Main Footer Content */}
        <div className="flex flex wrap items-center justify-around w-full px-24 gap-12 mb-16">
          {/* Left Column: Brand & Social */}
          <div className="space-y-4">
            {/* Brand Section */}
            <div className="flex items-center gap-4">
              <div className="relative w-12 h-12 shrink-0 rounded-md overflow-hidden border-[1px] border-white/40 shadow-lg shadow-emerald-900/30">
                <Image width={128} height={128} src='/images/selfiezoom.webp' alt={`${personal.firstName} ${personal.lastName}`} className="w-full h-full object-cover group-hover:scale-110 transition-all duration-200" />
              </div>
              <h2 className="text-2xl sm:text-3xl uppercase font-bold text-white">
                {personal.firstName} {personal.lastName}
              </h2>
            </div>

            {/* Social Links */}
            <div className="flex flex-wrap gap-3">
              {personal.linkdin && (
                <a href={personal.linkdin} target="_blank" rel="noopener noreferrer"
                  className={linkCls} aria-label="LinkedIn Profile">
                  <Linkedin size={20} />
                </a>
              )}
              {personal.github && (
                <a href={personal.github} target="_blank" rel="noopener noreferrer" className={linkCls} aria-label="GitHub Profile">
                  <Github size={20} />
                </a>
              )}
              {personal.gitlab && (
                <a href={personal.gitlab} target="_blank" rel="noopener noreferrer" className={linkCls} aria-label="GitLab Profile">
                  <Gitlab size={20} />
                </a>
              )}
              {personal.behance && (
                <a href={personal.behance} target="_blank" rel="noopener noreferrer" className={linkCls} aria-label="Behance Portfolio">
                  <Globe size={20} />
                </a>
              )}
              {personal.whatsapp && (
                <a href={`https://wa.me/${personal.whatsapp.replace(/[\s+\-]/g, '')}?text=Hello%20${encodeURIComponent(personal.firstName)}%2C%20I%20saw%20your%20portfolio%20and%20wanted%20to%20connect...`} target="_blank" rel="noopener noreferrer" className={linkCls} aria-label="Contact on WhatsApp">
                  <Phone size={20} />
                </a>
              )}
            </div>
          </div>

          {/* Right Column: Contact & Info */}
          <div className="space-y-8">
            {/* Contact Info */}
            <div className="space-y-4">
              {personal.email && (
                <ContentCard label='Email' content={personal.email} />
              )}

              {personal.location && (
                <ContentCard label='Location' content={personal.location} />
              )}
            </div>

            {/* Availability Status */}
            {personal.available && (
              <ContentCard label='Availability' content={`I'm available for opportunities`} />
            )}
          </div>
        </div>

        {/* Divider */}
        <Separator />
        {/* Footer Bottom */}
        <section className="border-t max-w-6xl py-8 w-full border-neutral-900 grid content-center justify-items-center gap-2">
          <p className="text-white/80 text-sm">&copy; {new Date().getFullYear()} {personal.firstName} {personal.lastName}</p>
          <p className="text-white/80 text-sm flex items-center justify-center flex-wrap gap-1">
            Developed with <Heart size={10} className="text-red-500 inline-block" /> by
            <a href="https://www.linkedin.com/in/salah-eddine-berredjem-2a3953361/" target="_blank" rel="noopener noreferrer" className="hover:opacity-70 text-white flex items-center justify-center font-bold p-1 underline group  transition-all duration-200 active:scale-90">
              <span className=" font-bold uppercase">Berredjem Salah Eddine</span>
              <ArrowUpRight size={14} className="inline-block group-hover:-translate-x-2 group-hover:translate-y-2 group-active:-translate-y-5  group-active:translate-x-5 transition-all duration-200" />
            </a>
          </p>
        </section>
      </div>

      {/* Scroll to Top Button */}
      {showScrollTop && (
        <button onClick={scrollToTop} className="fixed bottom-8 right-8 group z-50" aria-label="Scroll to top">
          <div className="relative p-2 bg-white text-emerald-900 rounded-xl border border-emerald-600/50 shadow-[0_0_10px_black] hover:shadow-emerald-700/40 transition-all duration-300 hover:scale-105 hover:border-emerald-500/50">
            <ArrowUp size={20} />
          </div>
        </button>
      )}
    </footer>
  );
}