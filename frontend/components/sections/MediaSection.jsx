"use client";

import { useState, useMemo, useEffect, useCallback, useRef, memo } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  Camera,
  Check,
  ChevronLeft,
  ChevronRight,
  Expand,
  Images,
  X,
} from "lucide-react";
import { MEDIA_CATEGORIES, MEDIA_ITEMS } from "@/frontend/lib/data/media";
import { ThreeDotsLoading } from "../ui/UsedUis";

const INITIAL_ALL_COUNT = 10;

const MediaTile = memo(function MediaTile({ item, spanClass, index, onOpen }) {
  const tileRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    const el = tileRef.current;
    if (!el || isVisible) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: "200px", threshold: 0.01 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [isVisible]);

  const isWide = spanClass.includes("col-span-2");
  const sizes = isWide
    ? "(max-width: 640px) 100vw, (max-width: 1024px) 66vw, 50vw"
    : "(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw";

  return (
    <motion.button
      ref={tileRef}
      type="button"
      layout
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      onClick={() => onOpen(index)}
      className={`group relative overflow-hidden rounded-xl border border-white/15 hover:border-white/70 bg-black/60 backdrop-blur-sm text-left cursor-pointer focus:outline-none focus:ring-2 focus:ring-white/60 transition-colors duration-300 ${spanClass}`}
      aria-label={`View ${item.event} photo`}
    >
      {/* Loading Skeleton */}
      {!isLoaded && !hasError && (
        <div
          aria-hidden="true"
          className="absolute inset-0 z-10 skeleton-shimmer grid content-center justify-items-center bg-black/70"
        >
          <ThreeDotsLoading />
        </div>
      )}

      {/* Error State */}
      {hasError ? (
        <div className="absolute inset-0 flex items-center justify-center bg-black/80 text-white/40 text-xs font-mono tracking-widest uppercase">
          Failed to load
        </div>
      ) : (
        isVisible && (
          <Image
            src={item.src}
            alt={item.alt}
            fill
            sizes={sizes}
            quality={75}
            loading="lazy"
            decoding="async"
            onLoad={() => setIsLoaded(true)}
            onError={() => {
              setHasError(true);
              setIsLoaded(true);
            }}
            className={`object-cover transition-all duration-500 ease-out group-hover:scale-105 ${
              isLoaded ? "opacity-100 scale-100" : "opacity-0 scale-105"
            }`}
          />
        )
      )}

      {/* Subtle permanent bottom vignette & hover overlay */}
      <div className="absolute inset-0 z-20 pointer-events-none bg-gradient-to-t from-black/80 via-black/15 to-transparent opacity-60 group-hover:opacity-90 transition-opacity duration-300" />

      {/* Top-right expand icon on hover */}
      <div className="absolute top-3 right-3 z-20 pointer-events-none p-2 rounded-lg bg-black/60 backdrop-blur-md border border-white/20 text-white opacity-0 -translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
        <Expand className="w-4 h-4" aria-hidden="true" />
      </div>

      {/* Event badge */}
      <div className="absolute bottom-3 left-3 right-3 z-20 pointer-events-none flex items-center justify-between gap-2">
        <span className="px-2.5 py-1 rounded-lg bg-black/65 backdrop-blur-md border border-white/25 text-white text-xs font-semibold tracking-wide">
          {item.event}
        </span>
      </div>
    </motion.button>
  );
});
MediaTile.displayName = "MediaTile";

const MediaLightbox = memo(function MediaLightbox({
  activeItem,
  lightboxIndex,
  totalCount,
  onClose,
  onPrev,
  onNext,
}) {
  const [loadedSrc, setLoadedSrc] = useState(null);
  const isImageLoaded = loadedSrc === activeItem?.src;

  if (!activeItem) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-xl p-4 sm:p-8"
      role="dialog"
      aria-modal="true"
      aria-label={`${activeItem.event} photo preview`}
    >
      {/* Close Button */}
      <button
        type="button"
        onClick={onClose}
        className="fixed top-5 right-5 z-50 p-2.5 rounded-xl bg-black/70 hover:bg-white hover:text-black text-white border border-white/30 transition-all duration-200 active:scale-90"
        aria-label="Close photo preview"
      >
        <X className="w-5 h-5" />
      </button>

      {/* Previous Button */}
      {totalCount > 1 && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onPrev();
          }}
          className="fixed left-3 sm:left-6 top-1/2 -translate-y-1/2 z-50 p-2.5 sm:p-3 rounded-xl bg-black/70 hover:bg-white hover:text-black text-white border border-white/30 transition-all duration-200 active:scale-90"
          aria-label="Previous photo"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
      )}

      {/* Next Button */}
      {totalCount > 1 && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onNext();
          }}
          className="fixed right-3 sm:right-6 top-1/2 -translate-y-1/2 z-50 p-2.5 sm:p-3 rounded-xl bg-black/70 hover:bg-white hover:text-black text-white border border-white/30 transition-all duration-200 active:scale-90"
          aria-label="Next photo"
        >
          <ChevronRight className="w-6 h-6" />
        </button>
      )}

      {/* Image Container */}
      <motion.div
        key={activeItem.id}
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.96 }}
        transition={{ duration: 0.2 }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-5xl flex flex-col items-center gap-4"
      >
        <div className="relative w-full h-[70vh] sm:h-[78vh] rounded-2xl overflow-hidden border border-white/20 bg-black/60 shadow-2xl">
          {!isImageLoaded && (
            <div
              aria-hidden="true"
              className="absolute inset-0 z-10 skeleton-shimmer grid content-center justify-items-center bg-black/70"
            >
              <ThreeDotsLoading />
            </div>
          )}

          <Image
            src={activeItem.src}
            alt={activeItem.alt}
            fill
            sizes="95vw"
            quality={90}
            priority
            onLoad={() => setLoadedSrc(activeItem.src)}
            className={`object-cover transition-opacity duration-300 ${
              isImageLoaded ? "opacity-100" : "opacity-0"
            }`}
          />
        </div>

        <div className="flex items-center justify-between w-full max-w-2xl px-4 py-2.5 rounded-xl bg-black/70 backdrop-blur-md border border-white/15 text-sm">
          <span className="px-3 py-1 rounded-lg bg-emerald-950/60 border border-white/30 text-white font-semibold">
            {activeItem.event}
          </span>
          <span className="text-gray-300 font-medium">
            {lightboxIndex + 1} / {totalCount}
          </span>
        </div>
      </motion.div>
    </motion.div>
  );
});
MediaLightbox.displayName = "MediaLightbox";

export default function MediaSection() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [showAll, setShowAll] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const categoryCounts = useMemo(() => {
    const counts = { all: MEDIA_ITEMS.length };
    MEDIA_ITEMS.forEach((item) => {
      counts[item.category] = (counts[item.category] || 0) + 1;
    });
    return counts;
  }, []);

  const filteredItems = useMemo(() => {
    if (selectedCategory === "all") return MEDIA_ITEMS;
    return MEDIA_ITEMS.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  const visibleItems = useMemo(() => {
    if (selectedCategory !== "all" || showAll) return filteredItems;
    return filteredItems.slice(0, INITIAL_ALL_COUNT);
  }, [filteredItems, selectedCategory, showAll]);

  const hasMore =
    selectedCategory === "all" && filteredItems.length > INITIAL_ALL_COUNT;

  const openLightbox = useCallback((index) => {
    setLightboxIndex(index);
  }, []);

  const closeLightbox = useCallback(() => {
    setLightboxIndex(null);
  }, []);

  const goPrev = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null
        ? null
        : (prev - 1 + filteredItems.length) % filteredItems.length
    );
  }, [filteredItems.length]);

  const goNext = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev + 1) % filteredItems.length
    );
  }, [filteredItems.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") goPrev();
      if (e.key === "ArrowRight") goNext();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [lightboxIndex, closeLightbox, goPrev, goNext]);

  const activeItem =
    lightboxIndex !== null ? filteredItems[lightboxIndex] : null;

  const isCompactCategory =
    selectedCategory !== "all" && visibleItems.length <= 2;

  const getTileSpanClass = useCallback(
    (item, index) => {
      if (isCompactCategory) {
        return "col-span-1 row-span-1";
      }
      if (selectedCategory === "all") {
        return item.span;
      }
      if (index === 0) return "col-span-2 row-span-2";
      if (index === 3) return "col-span-2 row-span-1";
      return "col-span-1 row-span-1";
    },
    [isCompactCategory, selectedCategory]
  );

  return (
    <section
      id="media-gallery"
      className="relative w-full px-6 py-10 grid content-center gap-7"
      aria-label="Media and Events Gallery"
    >
      {/* Header */}
      <header className="w-full flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-3 text-start">
          <p className="text-gray-400 text-lg lg:text-xl font-medium flex items-center gap-2">
            <Camera className="w-5 h-5 text-white/80" aria-hidden="true" />
            <span>Moments &amp; Highlights</span>
          </p>
          <h2 className="text-4xl lg:text-5xl xl:text-6xl font-bold bg-gradient-to-r from-white via-blue-100 to-cyan-100 bg-clip-text text-transparent">
            Media
          </h2>
        </div>

        <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 backdrop-blur-md border border-white/15 w-max text-sm text-gray-300">
          <Images className="w-4 h-4 text-white/80" aria-hidden="true" />
          <span>
            <strong className="text-white">{filteredItems.length}</strong>{" "}
            {filteredItems.length === 1 ? "photo" : "photos"}
          </span>
        </div>
      </header>

      {/* Category Filter Pills */}
      <div
        className="flex flex-wrap items-center justify-start md:justify-center gap-2 sm:gap-3 w-full"
        role="tablist"
        aria-label="Filter media by event"
      >
        {MEDIA_CATEGORIES.map((category) => {
          const isSelected = selectedCategory === category.id;
          const count = categoryCounts[category.id] || 0;
          return (
            <button
              key={category.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => {
                setSelectedCategory(category.id);
                setLightboxIndex(null);
              }}
              className={`group relative px-4 sm:px-5 py-2.5 rounded-xl backdrop-blur-md text-xs sm:text-sm font-semibold transition-all duration-300 flex items-center gap-2 cursor-pointer ${
                isSelected
                  ? "text-white bg-emerald-950/40 border-white border-[2px] shadow-[0_0_12px_rgba(255,255,255,0.15)]"
                  : "text-gray-300 hover:text-white bg-black/40 border border-neutral-700 hover:border-white/50"
              }`}
            >
              {isSelected && (
                <Check
                  strokeWidth={3}
                  className="w-3.5 h-3.5 text-white"
                  aria-hidden="true"
                />
              )}
              <span>{category.label}</span>
              <span
                className={`text-[11px] px-1.5 py-0.5 rounded-md ${
                  isSelected
                    ? "bg-white/20 text-white"
                    : "bg-white/5 text-gray-400 group-hover:text-gray-200"
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Bento Image Grid */}
      <motion.div
        layout
        className={
          isCompactCategory
            ? "grid grid-cols-1 sm:grid-cols-2 auto-rows-[260px] sm:auto-rows-[340px] gap-4 w-full"
            : "grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 auto-rows-[150px] sm:auto-rows-[190px] lg:auto-rows-[210px] gap-3 sm:gap-4 grid-flow-dense w-full"
        }
      >
        <AnimatePresence mode="popLayout">
          {visibleItems.map((item, index) => (
            <MediaTile
              key={item.id}
              item={item}
              index={index}
              spanClass={getTileSpanClass(item, index)}
              onOpen={openLightbox}
            />
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Show More / Show Less Button */}
      {hasMore && (
        <div className="w-full flex justify-center pt-2">
          <button
            type="button"
            onClick={() => setShowAll((prev) => !prev)}
            className="px-6 py-3 rounded-xl bg-white/5 hover:bg-white/15 backdrop-blur-md border border-white/25 hover:border-white text-white text-sm font-semibold transition-all duration-300 active:scale-95"
          >
            {showAll
              ? "Show fewer photos"
              : `Show all ${filteredItems.length} photos`}
          </button>
        </div>
      )}

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activeItem && (
          <MediaLightbox
            activeItem={activeItem}
            lightboxIndex={lightboxIndex}
            totalCount={filteredItems.length}
            onClose={closeLightbox}
            onPrev={goPrev}
            onNext={goNext}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
