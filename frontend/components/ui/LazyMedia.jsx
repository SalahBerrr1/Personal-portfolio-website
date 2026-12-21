// 'frontend/components/ui/LazyMedia.jsx'
"use client";
import React, { useMemo, memo, useRef, useEffect, useState, useCallback } from "react";
import { SpinnerLoading, ThreeDotsLoading } from "./UsedUis";
import Image from "next/image";


const LazyImage = ({
    src,
    alt,
    className = "",
    fallbackUrl = "/images/project.webp",
    skipCache = false, // New prop: bypass caching for large images
    ...props
}) => {
    const imgRef = useRef(null);
    const observerRef = useRef(null);
    const [isInViewport, setIsInViewport] = useState(false);
    const [imageSrc, setImageSrc] = useState(fallbackUrl);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);
    const loadingRef = useRef(false); // Prevent duplicate loads

    useEffect(() => {
        if (!src || loadingRef.current) {
            if (!src) {
                setImageSrc(fallbackUrl);
                setIsLoading(false);
            }
            return;
        }

        const checkCacheAndLoad = async () => {
            // Prevent duplicate concurrent loads
            if (loadingRef.current) return;
            loadingRef.current = true;

            try {
                const imageCache = (await import('@/frontend/lib/imageCache')).default;
                const cachedImageLoader = (await import('@/frontend/lib/imageLoader')).default;

                // Try cache first (fast path)
                if (!skipCache) {
                    const cached = imageCache.getCachedImage(src);
                    if (cached) {
                        setImageSrc(cached);
                        setIsLoading(false);
                        loadingRef.current = false;
                        return;
                    }
                }

                // Wait for viewport intersection before loading
                if (!isInViewport) {
                    loadingRef.current = false;
                    return;
                }

                // Load image
                setIsLoading(true);
                setError(null);

                const loadedSrc = await cachedImageLoader.loadImage(src, {
                    fallbackUrl,
                    forceRefresh: false,
                    maxWidth: 800,
                    skipCache // Pass skip cache option
                });

                setImageSrc(loadedSrc);
                setIsLoading(false);
            } catch (err) {
                console.error('Image load error:', err);
                setError(err.message);
                setImageSrc(fallbackUrl);
                setIsLoading(false);
            } finally {
                loadingRef.current = false;
            }
        };

        checkCacheAndLoad();
    }, [src, isInViewport, fallbackUrl, skipCache]);

    const cleanup = useCallback(() => {
        if (observerRef.current) {
            observerRef.current.disconnect();
            observerRef.current = null;
        }
    }, []);

    useEffect(() => {
        if (!src) return;

        observerRef.current = new IntersectionObserver(
            (entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting && !isInViewport) {
                        setIsInViewport(true);
                        cleanup();
                    }
                });
            },
            { threshold: 0.05, rootMargin: '100px' }
        );

        if (imgRef.current) {
            observerRef.current.observe(imgRef.current);
        }

        return cleanup;
    }, [src, isInViewport, cleanup]);

    const defaultClasses = "w-full h-full object-cover h-auto";
    const finalClasses = `${defaultClasses} ${className}`.trim();

    return (
        <div ref={imgRef} className={`relative ${finalClasses}`}>
            {/* Loading state */}
            {isLoading && (
                <div className="w-full h-[220px]  grid content-center justify-items-center">
                    <ThreeDotsLoading />
                </div>
            )}

            {/* Error state */}
            {error && !isLoading && (
                <div className="absolute inset-0 flex items-center justify-center rounded-md bg-white/[0.02] border border-white/8 min-h-[120px]">
                    <div className="text-center px-4">
                        <p className="text-white/40 text-xs font-mono tracking-widest uppercase">
                            Failed to load
                        </p>
                    </div>
                </div>
            )}

            {/* Image */}
            {imageSrc && !isLoading && (
                <Image
                    width={500}
                    height={500}
                    src={imageSrc}
                    alt={alt}
                    className={`${finalClasses} active:scale-[1.15] sm:hover:scale-[1.15] transition-all duration-500`}
                    loading="lazy"
                    onError={() => {
                        // Fallback if Image component fails
                        if (imageSrc !== fallbackUrl) {
                            setImageSrc(fallbackUrl);
                        }
                    }}
                    {...props}
                />
            )}
        </div>
    );
};

LazyImage.displayName = 'LazyImage';

// Lazy loaded media content for expanded card
const LazyMediaContent = memo(({ project }) => {
    const [isContentLoaded, setIsContentLoaded] = useState(false);

    const allMedia = useMemo(() => {
        const images = (project.projImageUrls || []).map(img => ({ ...img, type: 'image' }));
        return [...images].sort((a, b) => a.priority - b.priority);
    }, [project.projImageUrls]);

    useEffect(() => {
        const timer = setTimeout(() => setIsContentLoaded(true), 300);
        return () => clearTimeout(timer);
    }, []);

    // Initial content load — three dots centered
    if (!isContentLoaded) {
        return (
            <div className="grid content-center justigy-items-center">
                <div className="grid md:grid-cols-2 content-center justify-items-center w-full gap-6">
                    {Array.from({ length: 2 }).map((_, i) => (
                        <div key={i} className="flex items-center border-[1px] border-white/50 rounded-md justify-center w-full h-[200px] transition-all duration-300 hover:scale-[1.02] hover:z-10">
                            <ThreeDotsLoading />
                        </div>
                    ))}
                </div>
                <SpinnerLoading />
            </div>
        );
    }

    if (allMedia.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center w-full py-12 gap-2">
                <p className="text-white/30 text-xs font-mono tracking-widest uppercase">No media available</p>
            </div>
        );
    }

    return (
        <main className="grid md:grid-cols-2 content-center justify-items-center w-full gap-6">
            {allMedia.map((media, i) => (
                <div key={`img-${media.priority}-${i}`} className="flex items-center border-[1px] border-white/50 rounded-md justify-center w-full h-auto max-h-[300px] overflow-hidden transition-all duration-300 hover:z-10">
                    <LazyImage
                        src={media.url}
                        alt={`${project.projTitle} image ${i + 1}`}
                        fallbackUrl="/images/project.webp"
                    />
                </div>
            ))}
        </main>
    );
});

LazyMediaContent.displayName = 'LazyMediaContent';
LazyImage.displayName = 'LazyImage';

export default LazyMediaContent;