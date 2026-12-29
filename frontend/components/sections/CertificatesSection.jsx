"use client";

import { useState, useEffect, useCallback, useMemo, useRef } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { ArrowUpRight, Award, Expand, ImageOff, X } from "lucide-react";
import { certificates, certificatesTitle } from "@/data/certificates";
import { Separator } from "../ui/UsedUis";

const TILT_CLASSES = [
  "-rotate-[0.8deg]",
  "rotate-[0.9deg]",
  "-rotate-[0.6deg]",
  "rotate-[0.7deg]",
  "-rotate-[0.9deg]",
  "rotate-[0.5deg]",
  "-rotate-[0.7deg]",
];

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea, input, select, video[controls], [tabindex]:not([tabindex="-1"])';

const IS_DEV = process.env.NODE_ENV === "development";

function isCleanValue(value) {
  if (typeof value !== "string") return false;
  const trimmed = value.trim();
  if (!trimmed) return false;
  return !/\[[^\]]+\]/.test(trimmed);
}

export default function CertificatesSection() {
  const [activeIndex, setActiveIndex] = useState(null);
  const [zoomedMedia, setZoomedMedia] = useState(null);
  const [missingImages, setMissingImages] = useState(() => new Set());

  const modalRef = useRef(null);
  const closeBtnRef = useRef(null);
  const frameRefs = useRef([]);
  const lastOpenedIndexRef = useRef(null);

  const markImageMissing = useCallback((imagePath) => {
    setMissingImages((prev) => {
      if (prev.has(imagePath)) return prev;
      const next = new Set(prev);
      next.add(imagePath);
      return next;
    });
  }, []);

  const visibleCertificates = useMemo(() => {
    return (certificates || []).filter((cert) => {
      if (!cert || !isCleanValue(cert.image)) {
        return false;
      }
      if (cert.sample && !IS_DEV) {
        return false;
      }
      if (!IS_DEV && missingImages.has(cert.image)) {
        return false;
      }
      return true;
    });
  }, [missingImages]);

  const openModal = useCallback((index) => {
    lastOpenedIndexRef.current = index;
    setZoomedMedia(null);
    setActiveIndex(index);
  }, []);

  const closeModal = useCallback(() => {
    setZoomedMedia(null);
    setActiveIndex(null);
    const returnIndex = lastOpenedIndexRef.current;
    if (returnIndex !== null && frameRefs.current[returnIndex]) {
      setTimeout(() => {
        frameRefs.current[returnIndex]?.focus();
      }, 0);
    }
  }, []);

  const goPrev = useCallback(() => {
    setZoomedMedia(null);
    setActiveIndex((prev) =>
      prev === null
        ? null
        : (prev - 1 + visibleCertificates.length) % visibleCertificates.length
    );
  }, [visibleCertificates.length]);

  const goNext = useCallback(() => {
    setZoomedMedia(null);
    setActiveIndex((prev) =>
      prev === null ? null : (prev + 1) % visibleCertificates.length
    );
  }, [visibleCertificates.length]);

  // Lock page scroll + focus management + keyboard navigation & focus trap
  useEffect(() => {
    if (activeIndex === null) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusTimer = setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 0);

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        e.preventDefault();
        if (zoomedMedia) {
          setZoomedMedia(null);
        } else {
          closeModal();
        }
        return;
      }

      if (!zoomedMedia && visibleCertificates.length > 1) {
        if (e.key === "ArrowLeft") {
          e.preventDefault();
          goPrev();
          return;
        }
        if (e.key === "ArrowRight") {
          e.preventDefault();
          goNext();
          return;
        }
      }

      if (e.key === "Tab" && modalRef.current) {
        const focusables = modalRef.current.querySelectorAll(FOCUSABLE_SELECTOR);
        if (focusables.length === 0) return;

        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (e.shiftKey) {
          if (
            document.activeElement === first ||
            !modalRef.current.contains(document.activeElement)
          ) {
            e.preventDefault();
            last.focus();
          }
        } else {
          if (
            document.activeElement === last ||
            !modalRef.current.contains(document.activeElement)
          ) {
            e.preventDefault();
            first.focus();
          }
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      clearTimeout(focusTimer);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeIndex, zoomedMedia, visibleCertificates.length, closeModal, goPrev, goNext]);

  if (visibleCertificates.length === 0) {
    return null;
  }

  const activeCert =
    activeIndex !== null ? visibleCertificates[activeIndex] : null;
  const activeCertMissing = activeCert
    ? missingImages.has(activeCert.image)
    : false;

  const activeMedia = (activeCert?.media || []).filter(
    (m) => m && isCleanValue(m.src)
  );

  const cleanType = isCleanValue(activeCert?.type) ? activeCert.type.trim() : "";
  const cleanTitle = isCleanValue(activeCert?.title)
    ? activeCert.title.trim()
    : "";
  const cleanIssuer = isCleanValue(activeCert?.issuer)
    ? activeCert.issuer.trim()
    : "";
  const cleanDate = isCleanValue(activeCert?.date) ? activeCert.date.trim() : "";
  const cleanDescription = isCleanValue(activeCert?.description)
    ? activeCert.description.trim()
    : "";
  const cleanVerifyUrl = isCleanValue(activeCert?.verifyUrl)
    ? activeCert.verifyUrl.trim()
    : "";

  const subtitle = [cleanIssuer, cleanDate].filter(Boolean).join(" · ");

  const modalPortal =
    typeof document !== "undefined" && activeCert
      ? createPortal(
          <div
            onClick={closeModal}
            role="dialog"
            aria-modal="true"
            aria-label={cleanTitle || activeCert.alt || "Certificate details"}
            className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/85 backdrop-blur-md p-3 sm:p-6"
          >
            {/* Single Centered Box */}
            <div
              ref={modalRef}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-5xl max-h-[90vh] bg-[#0a0a0a] border border-white/15 rounded-2xl shadow-[0_32px_80px_rgba(0,0,0,0.95)] overflow-hidden flex flex-col lg:flex-row"
            >
              {/* Close Button — Top Right of Box */}
              <button
                ref={closeBtnRef}
                type="button"
                onClick={closeModal}
                aria-label="Close certificate popup"
                className="absolute top-3.5 right-3.5 z-30 p-2 rounded-xl bg-black/80 hover:bg-white hover:text-black text-white border border-white/20 transition-colors duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <X className="w-4 h-4" />
              </button>

              {/* LEFT (~60% desktop, top on mobile): Full Uncropped Certificate */}
              <div className="relative w-full lg:w-[60%] h-[36vh] sm:h-[44vh] lg:h-auto lg:min-h-[540px] shrink-0 bg-black/90 border-b lg:border-b-0 lg:border-r border-white/10 flex items-center justify-center p-4 sm:p-6">
                {activeCertMissing ? (
                  <div className="flex flex-col items-center justify-center gap-3 text-neutral-500 text-center px-6">
                    <ImageOff className="w-8 h-8" aria-hidden="true" />
                    <p className="text-xs font-mono uppercase tracking-[0.2em]">
                      Image coming soon
                    </p>
                    <p className="text-[11px] font-mono text-neutral-600">
                      {activeCert.image}
                    </p>
                  </div>
                ) : (
                  <div className="relative w-full h-full">
                    <Image
                      src={activeCert.image}
                      alt={activeCert.alt || cleanTitle || "Certificate"}
                      fill
                      unoptimized={activeCert.image.toLowerCase().endsWith(".svg")}
                      sizes="(max-width: 1024px) 95vw, 60vw"
                      quality={90}
                      priority
                      onError={() => markImageMissing(activeCert.image)}
                      className="object-contain"
                    />
                  </div>
                )}
              </div>

              {/* RIGHT (~40% desktop, bottom on mobile): Scrollable Details + Fixed Prev/Next */}
              <div className="w-full lg:w-[40%] flex flex-col min-h-0 flex-1 bg-[#0a0a0a]">
                <div className="flex-1 overflow-y-auto custom-scrollbar p-5 sm:p-6 space-y-5 text-left">
                  {(cleanType || cleanTitle || subtitle) && (
                    <div className="space-y-2 pr-8">
                      {cleanType && (
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-md bg-white/[0.08] border border-white/20 text-[11px] font-bold uppercase tracking-[0.1em] text-white">
                          {cleanType}
                        </span>
                      )}

                      {cleanTitle && (
                        <h3 className="text-lg sm:text-xl font-bold tracking-tight text-white leading-snug">
                          {cleanTitle}
                        </h3>
                      )}

                      {subtitle && (
                        <p className="text-xs font-normal text-neutral-400 leading-[1.7]">
                          {subtitle}
                        </p>
                      )}
                    </div>
                  )}

                  {cleanDescription && (
                    <p className="text-xs sm:text-sm font-normal text-neutral-300 leading-[1.7]">
                      {cleanDescription}
                    </p>
                  )}

                  {cleanVerifyUrl && (
                    <div className="pt-1">
                      <a
                        href={cleanVerifyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white text-black hover:bg-neutral-200 text-xs font-bold uppercase tracking-[0.1em] transition-colors"
                      >
                        <span>Verify</span>
                        <ArrowUpRight
                          size={15}
                          strokeWidth={2.25}
                          className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          aria-hidden="true"
                        />
                      </a>
                    </div>
                  )}

                  {/* Extra Media (Photos & Videos) */}
                  {activeMedia.length > 0 && (
                    <div className="space-y-4 pt-3 border-t border-white/10">
                      {activeMedia.map((item, idx) => {
                        const isVideo = item.kind === "video";
                        const isSvg = item.src.toLowerCase().endsWith(".svg");
                        const cleanCaption = isCleanValue(item.caption)
                          ? item.caption.trim()
                          : "";

                        return (
                          <figure key={`${item.src}-${idx}`} className="space-y-1.5">
                            {isVideo ? (
                              <video
                                src={item.src}
                                controls
                                preload="metadata"
                                playsInline
                                className="w-full rounded-xl bg-black border border-white/15"
                              />
                            ) : (
                              <button
                                type="button"
                                onClick={() => setZoomedMedia(item)}
                                aria-label={`Enlarge ${item.alt || "media photo"}`}
                                className="group/media relative block w-full aspect-[16/10] rounded-xl overflow-hidden bg-black border border-white/15 hover:border-white/50 transition-colors cursor-zoom-in focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                              >
                                <Image
                                  src={item.src}
                                  alt={item.alt || cleanCaption || "Extra media"}
                                  fill
                                  unoptimized={isSvg}
                                  sizes="(max-width: 1024px) 90vw, 35vw"
                                  className="object-cover transition-transform duration-300 group-hover/media:scale-105 motion-reduce:transition-none motion-reduce:group-hover/media:scale-100"
                                />
                                <span className="absolute top-2.5 right-2.5 p-1.5 rounded-lg bg-black/80 border border-white/25 text-white opacity-0 group-hover/media:opacity-100 transition-opacity duration-200">
                                  <Expand className="w-3.5 h-3.5" aria-hidden="true" />
                                </span>
                              </button>
                            )}

                            {cleanCaption && (
                              <figcaption className="text-xs text-neutral-400 leading-snug">
                                {cleanCaption}
                              </figcaption>
                            )}
                          </figure>
                        );
                      })}
                    </div>
                  )}
                </div>

                {/* Always-Visible Bottom Navigation Bar */}
                <div className="shrink-0 border-t border-white/10 bg-[#0a0a0a] px-5 py-3.5 flex items-center justify-between text-xs">
                  <button
                    type="button"
                    onClick={goPrev}
                    disabled={visibleCertificates.length <= 1}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-bold uppercase tracking-[0.1em] text-neutral-300 hover:text-white hover:bg-white/10 disabled:opacity-30 disabled:pointer-events-none transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                    aria-label="Previous certificate"
                  >
                    <span aria-hidden="true">←</span>
                    <span>prev</span>
                  </button>

                  <span className="font-bold uppercase tracking-[0.1em] text-neutral-400">
                    {activeIndex + 1} / {visibleCertificates.length}
                  </span>

                  <button
                    type="button"
                    onClick={goNext}
                    disabled={visibleCertificates.length <= 1}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-bold uppercase tracking-[0.1em] text-neutral-300 hover:text-white hover:bg-white/10 disabled:opacity-30 disabled:pointer-events-none transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                    aria-label="Next certificate"
                  >
                    <span>next</span>
                    <span aria-hidden="true">→</span>
                  </button>
                </div>
              </div>

              {/* Enlarged Extra-Media Photo Overlay */}
              {zoomedMedia && (
                <div
                  onClick={() => setZoomedMedia(null)}
                  className="absolute inset-0 z-40 flex flex-col items-center justify-center bg-black/95 backdrop-blur-md p-4 sm:p-6 gap-3"
                >
                  <button
                    type="button"
                    onClick={() => setZoomedMedia(null)}
                    aria-label="Close enlarged photo"
                    className="absolute top-3.5 right-3.5 z-50 p-2 rounded-xl bg-black/80 hover:bg-white hover:text-black text-white border border-white/25 transition-colors cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>

                  <div
                    onClick={(e) => e.stopPropagation()}
                    className="relative w-full flex-1 min-h-0 max-h-[76vh]"
                  >
                    <Image
                      src={zoomedMedia.src}
                      alt={zoomedMedia.alt || zoomedMedia.caption || "Enlarged media"}
                      fill
                      unoptimized={zoomedMedia.src.toLowerCase().endsWith(".svg")}
                      sizes="95vw"
                      quality={90}
                      className="object-contain"
                    />
                  </div>

                  {isCleanValue(zoomedMedia.caption) && (
                    <p
                      onClick={(e) => e.stopPropagation()}
                      className="text-xs sm:text-sm text-neutral-300 text-center max-w-2xl"
                    >
                      {zoomedMedia.caption}
                    </p>
                  )}
                </div>
              )}
            </div>
          </div>,
          document.body
        )
      : null;

  return (
    <>
      <section
        id="certificates-section"
        className="relative w-full px-6 py-20 grid content-center gap-12"
        aria-label="Certificates and Attestations"
      >
        {/* Header */}
        <header className="w-full space-y-3 text-start">
          <Award className="w-5 h-5 text-white/80" aria-hidden="true" />
          <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold tracking-tight text-white">
            {certificatesTitle || "Certificates & Attestations"}
          </h2>
        </header>

        {/* Gallery Wall: 3 Desktop, 2 Tablet, 1 Mobile — Last Row Centered */}
        <div className="flex flex-wrap justify-center items-center gap-x-8 gap-y-12 w-full">
          {visibleCertificates.map((cert, index) => {
            const tiltClass = TILT_CLASSES[index % TILT_CLASSES.length];
            const isSvg = cert.image.toLowerCase().endsWith(".svg");
            const isMissing = missingImages.has(cert.image);

            return (
              <div
                key={`${cert.image}-${index}`}
                className="flex flex-col items-center w-full sm:w-[calc(50%-1rem)] lg:w-[calc(33.333%-1.35rem)] max-w-[340px]"
              >
                {/* Small Wall Nail & Hanging String */}
                <div
                  aria-hidden="true"
                  className="relative flex flex-col items-center w-full pointer-events-none select-none -mb-0.5 z-10"
                >
                  <span className="w-2.5 h-2.5 rounded-full bg-gradient-to-br from-neutral-300 via-neutral-500 to-neutral-800 border border-white/25 shadow-[0_2px_5px_rgba(0,0,0,0.95)]" />
                  <svg
                    width="140"
                    height="24"
                    viewBox="0 0 140 24"
                    fill="none"
                    className="-mt-1"
                  >
                    <path
                      d="M70 2 L14 24 M70 2 L126 24"
                      stroke="rgba(255,255,255,0.28)"
                      strokeWidth="1.25"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>

                {/* Framed Certificate on Wall (image only, no text underneath) */}
                <button
                  ref={(el) => {
                    frameRefs.current[index] = el;
                  }}
                  type="button"
                  onClick={() => openModal(index)}
                  aria-label={cert.alt || cert.title || `View certificate ${index + 1}`}
                  className={`group relative inline-block max-w-full cursor-zoom-in focus:outline-none focus-visible:ring-2 focus-visible:ring-white rounded-[2px] transition-all duration-300 ease-out hover:rotate-0 hover:-translate-y-2 motion-reduce:rotate-0 motion-reduce:hover:translate-y-0 motion-reduce:transition-none ${tiltClass}`}
                >
                  <div className="relative p-[7px] sm:p-[9px] bg-[#171412] border border-white/15 rounded-[2px] shadow-[0_22px_42px_-8px_rgba(0,0,0,0.95),0_8px_18px_rgba(0,0,0,0.8),inset_0_1px_0_rgba(255,255,255,0.1)] group-hover:shadow-[0_30px_56px_-8px_rgba(0,0,0,0.98),0_12px_24px_rgba(0,0,0,0.85)] transition-shadow duration-300 overflow-hidden">
                    <div className="p-3 sm:p-4 bg-[#f3efe6] shadow-[inset_0_1px_5px_rgba(0,0,0,0.2)]">
                      <div className="bg-white border border-black/10 overflow-hidden flex items-center justify-center">
                        {isMissing ? (
                          <div className="w-[240px] sm:w-[260px] aspect-[4/3] bg-neutral-100 flex flex-col items-center justify-center gap-2 px-4 text-center text-neutral-500">
                            <ImageOff className="w-5 h-5 text-neutral-400" aria-hidden="true" />
                            <span className="text-[11px] font-mono uppercase tracking-[0.16em] text-neutral-600">
                              Image coming soon
                            </span>
                            {isCleanValue(cert.title) && (
                              <span className="text-[11px] text-neutral-500 line-clamp-2">
                                {cert.title}
                              </span>
                            )}
                          </div>
                        ) : (
                          <Image
                            src={cert.image}
                            alt={cert.alt || cert.title || `Certificate ${index + 1}`}
                            width={800}
                            height={800}
                            unoptimized={isSvg}
                            onError={() => markImageMissing(cert.image)}
                            sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 30vw"
                            className="block max-w-full max-h-[290px] sm:max-h-[320px] w-auto h-auto object-contain"
                          />
                        )}
                      </div>
                    </div>

                    {/* Hover Title Overlay */}
                    {isCleanValue(cert.title) && (
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 bottom-0 z-20 px-4 pt-8 pb-3.5 bg-gradient-to-t from-black/95 via-black/80 to-transparent text-left opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200 motion-reduce:transition-none"
                      >
                        <p className="text-sm sm:text-base font-semibold text-white leading-snug drop-shadow">
                          {cert.title}
                        </p>
                        {(isCleanValue(cert.issuer) || isCleanValue(cert.date)) && (
                          <p className="text-[11px] text-neutral-300 mt-0.5 truncate">
                            {[cert.issuer, cert.date].filter(isCleanValue).join(" · ")}
                          </p>
                        )}
                      </div>
                    )}
                  </div>
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {modalPortal}
      <Separator />
    </>
  );
}
