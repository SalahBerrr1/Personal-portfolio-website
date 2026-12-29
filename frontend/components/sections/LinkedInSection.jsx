"use client";

import { useEffect, useMemo, useRef, useState, memo } from "react";
import Link from "next/link";
import { ArrowUpRight, Linkedin } from "lucide-react";
import { profile } from "@/data/profile";
import { linkedinSection, linkedinPosts } from "@/data/linkedin";
import { Separator, ThreeDotsLoading } from "../ui/UsedUis";

function getPostUrlFromEmbed(embedUrl) {
  if (!embedUrl) return "";
  return embedUrl.replace("/embed/feed/update/", "/feed/update/");
}

const LinkedInEmbedCard = memo(function LinkedInEmbedCard({ embedUrl, postUrl, index }) {
  const containerRef = useRef(null);
  const [shouldLoad, setShouldLoad] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || shouldLoad) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: "250px", threshold: 0.01 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [shouldLoad]);

  return (
    <article
      ref={containerRef}
      className="group relative grid content-center justify-items-center w-full max-w-[450px] lg:max-w-full h-[540px] sm:h-[580px] rounded-2xl overflow-hidden border border-white/15 hover:border-white/60 bg-black/70 backdrop-blur-md shadow-[0_12px_36px_rgba(0,0,0,0.5)] hover:shadow-[0_20px_50px_rgba(0,0,0,0.8)] hover:-translate-y-1 transition-all duration-300"
    >
      {!isLoaded && (
        <div
          aria-hidden="true"
          className="absolute inset-0 z-10 skeleton-shimmer grid content-center justify-items-center bg-black/75"
        >
          <ThreeDotsLoading />
        </div>
      )}

      {shouldLoad && (
        <iframe
          src={embedUrl}
          title={`LinkedIn post ${index + 1} by ${profile.name}`}
          loading="lazy"
          allowFullScreen
          onLoad={() => setIsLoaded(true)}
          className={`w-full h-[540px] sm:h-[580px] border-0 bg-white transition-opacity duration-500 ${isLoaded ? "opacity-100" : "opacity-0"
            }`}
        />
      )}

      {/* Full-card hover tint (pointer-events-none so scrolling & scrollbar stay interactive) */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-10 pointer-events-none bg-gradient-to-t from-black/70 via-black/20 to-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
      />

      {postUrl && (
        <a
          href={postUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Open LinkedIn post ${index + 1} in a new tab`}
          className="absolute bottom-3 right-5 z-20 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-black/90 hover:bg-white hover:text-black backdrop-blur-md border border-white/30 text-white text-xs font-semibold opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200 shadow-xl"
        >
          <Linkedin size={13} aria-hidden="true" />
          <span>View on LinkedIn</span>
          <ArrowUpRight size={13} aria-hidden="true" />
        </a>
      )}
    </article>
  );
});
LinkedInEmbedCard.displayName = "LinkedInEmbedCard";

export default function LinkedInSection() {
  const posts = useMemo(
    () =>
      (linkedinPosts || [])
        .map((item) => {
          if (typeof item === "string") {
            const embedUrl = item.trim();
            return embedUrl
              ? { embedUrl, postUrl: getPostUrlFromEmbed(embedUrl) }
              : null;
          }
          if (item && typeof item === "object" && item.embedUrl) {
            const embedUrl = item.embedUrl.trim();
            const postUrl = (item.postUrl || getPostUrlFromEmbed(embedUrl)).trim();
            return embedUrl ? { embedUrl, postUrl } : null;
          }
          return null;
        })
        .filter(Boolean)
        .slice(0, 3),
    []
  );

  if (posts.length === 0) {
    return null;
  }

  return (
    <section
      id="linkedin"
      className="relative w-full px-6 py-10 grid content-center gap-7"
      aria-label="From LinkedIn"
    >
      {/* Header + Follow CTA */}
      <header className="w-full flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-3 text-start">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold text-white tracking-tight">
            <Linkedin className="w-5 h-5 text-white/80" aria-hidden="true" />
            Recent Activity
          </h2>
        </div>

        {profile.links?.linkedin && (
          <Link
            href={profile.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center justify-center gap-2 h-11 px-5 rounded-xl bg-white text-black hover:bg-neutral-200 font-bold uppercase tracking-[0.1em] text-xs transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 w-max max-w-full shrink-0"
          >
            <Linkedin size={15} strokeWidth={2.25} aria-hidden="true" />
            <span>{linkedinSection?.followLabel || "Follow on LinkedIn"}</span>
            <ArrowUpRight
              size={15}
              strokeWidth={2.25}
              className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </Link>
        )}
      </header>

      {/* 3 Columns on Desktop, 1 Column on Mobile */}
      <div className="grid content-center justify-items-center grid-cols-1 lg:grid-cols-3 gap-5 w-full">
        {posts.map((post, index) => (
          <LinkedInEmbedCard
            key={post.embedUrl}
            embedUrl={post.embedUrl}
            postUrl={post.postUrl}
            index={index}
          />
        ))}
      </div>
    </section>
  );
}
