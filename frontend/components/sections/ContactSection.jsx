"use client";

import { useState, useCallback, useMemo } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Check,
  Copy,
  Database,
  Github,
  Gitlab,
  Globe,
  Instagram,
  Linkedin,
  Mail,
  MessageCircle,
} from "lucide-react";
import { contact } from "@/data/contact";

const PLATFORM_ICONS = {
  linkedin: Linkedin,
  github: Github,
  gitlab: Gitlab,
  kaggle: Database,
  instagram: Instagram,
  gmail: Mail,
  whatsapp: MessageCircle,
};

export default function ContactSection() {
  const [copiedKey, setCopiedKey] = useState(null);

  const platforms = useMemo(() => {
    if (!contact?.platforms) return [];
    return contact.platforms.filter((item) => item?.href && item.href.trim() !== "");
  }, []);

  const handleCopy = useCallback(async (key, value) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      setTimeout(() => {
        setCopiedKey((prev) => (prev === key ? null : prev));
      }, 2000);
    } catch (err) {
      console.error("Failed to copy:", err);
    }
  }, []);

  if (!contact) return null;

  const gmailComposeUrl = contact.email
    ? `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(contact.email)}`
    : "";

  return (
    <section
      id="contact-section"
      className="relative w-full px-6 py-16 grid content-center gap-10"
      aria-label="Contact Section"
    >
      {/* Title */}
      <header className="w-full space-y-3 text-start">
        <Mail className="w-5 h-5 text-white/80" aria-hidden="true" />
        <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold tracking-tight text-white">
          {contact.title || "Contact"}
        </h2>
      </header>

      {/* Footer-style Left-Bordered Contact Info Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full">
        {/* Email */}
        {contact.email && (
          <div className="border-l-2 border-white pl-4 space-y-3">
            <p className="text-white text-xs uppercase font-bold tracking-[0.1em]">
              Email
            </p>
            <p className="text-xs sm:text-sm font-normal text-neutral-200 break-all leading-[1.7]">
              {contact.email}
            </p>
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <a
                href={gmailComposeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white text-black hover:bg-neutral-200 text-[11px] font-bold uppercase tracking-[0.1em] transition-colors"
              >
                <Mail size={13} aria-hidden="true" />
                <span>Send Email</span>
              </a>
              <button
                type="button"
                onClick={() => handleCopy("email", contact.email)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-black border border-white/30 hover:border-white text-white text-[11px] font-bold uppercase tracking-[0.1em] transition-colors cursor-pointer"
                aria-label="Copy email address"
              >
                {copiedKey === "email" ? (
                  <>
                    <Check size={13} aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy size={13} aria-hidden="true" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>
          </div>
        )}

        {/* Phone & WhatsApp */}
        {contact.phone && (
          <div className="border-l-2 border-white pl-4 space-y-3">
            <p className="text-white text-xs uppercase font-bold tracking-[0.1em]">
              Phone &amp; WhatsApp
            </p>
            <p className="text-xs sm:text-sm font-normal text-neutral-200 leading-[1.7]">
              {contact.phone}
            </p>
            <div className="flex flex-wrap items-center gap-2 pt-1">
              {contact.whatsappUrl && (
                <Link
                  href={contact.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white text-black hover:bg-neutral-200 text-[11px] font-bold uppercase tracking-[0.1em] transition-colors"
                >
                  <MessageCircle size={13} aria-hidden="true" />
                  <span>WhatsApp</span>
                </Link>
              )}
              <button
                type="button"
                onClick={() => handleCopy("phone", contact.phone)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-black border border-white/30 hover:border-white text-white text-[11px] font-bold uppercase tracking-[0.1em] transition-colors cursor-pointer"
                aria-label="Copy phone number"
              >
                {copiedKey === "phone" ? (
                  <>
                    <Check size={13} aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy size={13} aria-hidden="true" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>
          </div>
        )}

        {/* Location & Availability */}
        {contact.location && (
          <div className="border-l-2 border-white pl-4 space-y-2">
            <p className="text-white text-xs uppercase font-bold tracking-[0.1em]">
              Location &amp; Availability
            </p>
            <p className="text-xs sm:text-sm font-normal text-neutral-200 leading-[1.7]">
              {contact.location}
            </p>
            <p className="text-xs font-normal text-neutral-400 leading-[1.7]">
              Available for opportunities
            </p>
          </div>
        )}
      </div>

      {/* Footer-style Social & Platform Links */}
      {platforms.length > 0 && (
        <div className="border-l-2 border-white pl-4 space-y-4 w-full">
          <p className="text-white text-xs uppercase font-bold tracking-[0.1em]">
            Platforms
          </p>
          <div className="flex flex-wrap gap-3">
            {platforms.map((platform) => {
              const Icon = PLATFORM_ICONS[platform.id] || Globe;
              return (
                <Link
                  key={platform.id}
                  href={platform.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2.5 px-4 py-2.5 bg-black rounded-lg border border-white/30 hover:border-white transition-all duration-200 hover:scale-[0.98] active:scale-95"
                >
                  <Icon size={17} className="text-white shrink-0" aria-hidden="true" />
                  <span className="text-xs font-bold uppercase tracking-[0.1em] text-white">
                    {platform.name}
                  </span>
                  <ArrowUpRight
                    size={14}
                    className="text-neutral-400 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-200"
                    aria-hidden="true"
                  />
                </Link>
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
}
