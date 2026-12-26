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
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { profile } from "@/data/profile";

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
  const contact = profile.contact;

  const platforms = useMemo(() => {
    if (!contact?.platforms) return [];
    return contact.platforms.filter((item) => item?.href && item.href.trim() !== "");
  }, [contact]);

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

  const cleanPhoneHref = contact.phone
    ? `tel:${contact.phone.replace(/[\s\-()]/g, "")}`
    : "";

  return (
    <section
      id="contact-section"
      className="relative w-full px-6 py-20 grid content-center gap-8"
      aria-label="Contact Section"
    >
      {/* Header */}
      <header className="w-full flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-3 text-start max-w-2xl">
          <Mail className="w-5 h-5 text-white/80" aria-hidden="true" />
          <h2 className="text-4xl lg:text-5xl xl:text-6xl font-bold tracking-tight text-white">
            {contact.title || "Contact"}
          </h2>
          {contact.description && (
            <p className="text-sm sm:text-base text-neutral-400 leading-relaxed">
              {contact.description}
            </p>
          )}
        </div>

        {contact.location && (
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/[0.04] backdrop-blur-md border border-white/15 w-max text-xs sm:text-sm text-neutral-300 shrink-0">
            <MapPin className="w-4 h-4 text-white/80 shrink-0" aria-hidden="true" />
            <span>{contact.location}</span>
          </div>
        )}
      </header>

      {/* Primary Direct Contact Cards: Email & Phone/WhatsApp */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5 w-full">
        {/* Email Card */}
        {contact.email && (
          <article className="flex flex-col justify-between gap-5 p-6 rounded-2xl bg-black/65 backdrop-blur-xl border border-white/20 hover:border-white/50 transition-colors shadow-[0_12px_36px_rgba(0,0,0,0.45)]">
            <div className="space-y-2">
              <div className="flex items-center gap-2.5 text-neutral-400 text-xs font-semibold uppercase tracking-[0.16em]">
                <Mail className="w-4 h-4 text-white" aria-hidden="true" />
                <span>Email (Gmail)</span>
              </div>
              <p className="text-lg sm:text-xl font-semibold text-white break-all">
                {contact.email}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href={`mailto:${contact.email}`}
                className="inline-flex items-center justify-center gap-2 h-10 px-4 rounded-xl bg-white text-black hover:bg-neutral-200 text-xs sm:text-sm font-semibold transition-all duration-200 active:scale-95"
              >
                <Mail size={15} aria-hidden="true" />
                <span>Send Email</span>
              </a>

              <button
                type="button"
                onClick={() => handleCopy("email", contact.email)}
                className="inline-flex items-center justify-center gap-2 h-10 px-4 rounded-xl bg-white/[0.05] hover:bg-white/[0.12] border border-white/20 hover:border-white/45 text-white text-xs sm:text-sm font-medium transition-all duration-200 active:scale-95 cursor-pointer"
                aria-label="Copy email address"
              >
                {copiedKey === "email" ? (
                  <>
                    <Check size={15} aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy size={15} aria-hidden="true" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>
          </article>
        )}

        {/* Phone & WhatsApp Card */}
        {contact.phone && (
          <article className="flex flex-col justify-between gap-5 p-6 rounded-2xl bg-black/65 backdrop-blur-xl border border-white/20 hover:border-white/50 transition-colors shadow-[0_12px_36px_rgba(0,0,0,0.45)]">
            <div className="space-y-2">
              <div className="flex items-center gap-2.5 text-neutral-400 text-xs font-semibold uppercase tracking-[0.16em]">
                <Phone className="w-4 h-4 text-white" aria-hidden="true" />
                <span>Phone &amp; WhatsApp</span>
              </div>
              <p className="text-lg sm:text-xl font-semibold text-white">
                {contact.phone}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href={cleanPhoneHref}
                className="inline-flex items-center justify-center gap-2 h-10 px-4 rounded-xl bg-white text-black hover:bg-neutral-200 text-xs sm:text-sm font-semibold transition-all duration-200 active:scale-95"
              >
                <Phone size={15} aria-hidden="true" />
                <span>Call</span>
              </a>

              {contact.whatsappUrl && (
                <Link
                  href={contact.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 h-10 px-4 rounded-xl bg-white/[0.05] hover:bg-white/[0.12] border border-white/20 hover:border-white/45 text-white text-xs sm:text-sm font-medium transition-all duration-200 active:scale-95"
                >
                  <MessageCircle size={15} aria-hidden="true" />
                  <span>WhatsApp</span>
                </Link>
              )}

              <button
                type="button"
                onClick={() => handleCopy("phone", contact.phone)}
                className="inline-flex items-center justify-center gap-2 h-10 px-4 rounded-xl bg-white/[0.05] hover:bg-white/[0.12] border border-white/20 hover:border-white/45 text-white text-xs sm:text-sm font-medium transition-all duration-200 active:scale-95 cursor-pointer"
                aria-label="Copy phone number"
              >
                {copiedKey === "phone" ? (
                  <>
                    <Check size={15} aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy size={15} aria-hidden="true" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>
          </article>
        )}
      </div>

      {/* Social & Developer Platforms Grid */}
      {platforms.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 w-full">
          {platforms.map((platform) => {
            const Icon = PLATFORM_ICONS[platform.id] || Globe;
            const isMailto = platform.href.startsWith("mailto:");
            return (
              <Link
                key={platform.id}
                href={platform.href}
                target={isMailto ? undefined : "_blank"}
                rel={isMailto ? undefined : "noopener noreferrer"}
                className="group flex items-center justify-between gap-4 p-4 rounded-2xl bg-black/55 hover:bg-white/[0.07] backdrop-blur-xl border border-white/15 hover:border-white/50 hover:-translate-y-0.5 transition-all duration-200"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="h-10 w-10 rounded-xl bg-white/[0.06] border border-white/15 flex items-center justify-center text-white shrink-0 group-hover:bg-white group-hover:text-black transition-colors duration-200">
                    <Icon size={18} aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-white">
                      {platform.name}
                    </p>
                    <p className="text-xs text-neutral-400 truncate">
                      {platform.handle}
                    </p>
                  </div>
                </div>

                <ArrowUpRight
                  size={16}
                  className="text-neutral-500 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-200 shrink-0"
                  aria-hidden="true"
                />
              </Link>
            );
          })}
        </div>
      )}
    </section>
  );
}
