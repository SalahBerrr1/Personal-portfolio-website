//frontend/components/ui/ProjectCard.jsx
"use client";
import React, { useCallback, useMemo, memo, useEffect, useRef, useState } from "react";
import { ExternalLink, ImageOff } from "lucide-react";
import useCachedImage from "@/frontend/lib/hooks/useCachedImage";
import Image from "next/image";
import ActionButton from "./ActionButton";

const ProjectCard = memo(({ project, setExpandedProjectId, index = 0 }) => {
    const [isVisible, setIsVisible] = useState(false);
    const cardRef = useRef(null);

    // Sort images by priority
    const sortedImages = useMemo(() =>
        project.projImageUrls?.sort((a, b) => a.priority - b.priority) || [],
        [project.projImageUrls]
    );

    // Get the first image URL (highest priority) or use projCoverUrl
    const coverImageUrl = useMemo(() => {
        // Use projCoverUrl if it exists (it now falls back to first image internally)
        if (project.projCoverUrl) {
            return project.projCoverUrl;
        }
        // Extra fallback: if projCoverUrl is null, use first from array
        return sortedImages.length > 0 ? sortedImages[0].url : null;
    }, [project.projCoverUrl, sortedImages]);

    // Cache the cover image
    const { imageSrc: cachedCoverImage, isLoading: isLoadingImage } = useCachedImage(
        coverImageUrl,
        {
            fallbackUrl: '/images/project.webp',
            forceRefresh: false
        }
    );

    const handleExpand = useCallback(() => {
        setExpandedProjectId(project.id);
    }, [project.id, setExpandedProjectId]);

    // Intersection Observer for scroll animation
    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                }
            },
            {
                threshold: 0.1,
                rootMargin: '0px 0px -80px 0px'
            }
        );

        if (cardRef.current) {
            observer.observe(cardRef.current);
        }

        return () => {
            if (cardRef.current) {
                observer.unobserve(cardRef.current);
            }
        };
    }, []);

    return (
        <div ref={cardRef} onClick={handleExpand} className={`w-[300px] h-[450px] group mx-auto relative bg-cover bg-center bg-transparent text-white flex flex-col rounded-2xl cursor-zoom-in transition-all duration-700 ease-out ${isVisible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-12 scale-95'}`} style={{ transitionDelay: `${index * 100}ms` }}>
            <main className="relative bg-gradient-to-br h-full border-[1px] border-white/30 from-emerald-500/10 via-black/80 to-black/5 backdrop-blur-md rounded-2xl overflow-hidden transform group-hover:-translate-y-2 transition-all duration-300 hover:shadow-[0_0_20px_rgba(255,255,255,0.1)]">
                {/* Cover Image - Cached or Neutral Placeholder */}
                <section role="img" aria-label="project image" className={`w-full h-[50%] relative overflow-hidden transition-all duration-500 ${isVisible ? 'opacity-100' : 'opacity-0'}`} style={{ transitionDelay: `${index * 100 + 200}ms` }}>
                    {!coverImageUrl ? (
                        <div className="w-full h-full bg-neutral-900/90 border-b border-white/10 flex flex-col items-center justify-center gap-2 text-neutral-500">
                            <ImageOff size={24} aria-hidden="true" />
                            <span className="text-[11px] font-mono uppercase tracking-widest">No preview yet</span>
                            <button aria-label={`View ${project.projTitle} project details`} onClick={handleExpand} className="absolute top-4 right-4 w-10 h-10 bg-white shadow-[0_0_10px_rgba(0,0,0,1)] backdrop-blur-sm rounded-full border border-blue-400/30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 transform group-hover:rotate-45" >
                                <ExternalLink size={16} strokeWidth={3} className="text-black" aria-hidden="true" />
                            </button>
                        </div>
                    ) : isLoadingImage ? (
                        <div className="absolute inset-0 flex items-center justify-center">
                            <div className="animate-spin rounded-full h-8 w-8 border-4 border-white border-t-transparent"></div>
                        </div>
                    ) : (
                        <>
                            <Image width={500} height={500} src={cachedCoverImage} alt={`${project.projTitle} cover`} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" loading="lazy" />
                            <button aria-label={`View ${project.projTitle} project details`} onClick={handleExpand} className="absolute top-4 right-4 w-10 h-10 bg-white shadow-[0_0_10px_rgba(0,0,0,1)] backdrop-blur-sm rounded-full border border-blue-400/30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 transform group-hover:rotate-45" >
                                <ExternalLink size={16} strokeWidth={3} className="text-black" aria-hidden="true" />
                            </button>
                        </>
                    )}
                </section>

                <article className={`grid h-[50%] content-between justify-items-start px-5 py-3 text-white overflow-hidden transition-all duration-600 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-4'}`} style={{ transitionDelay: `${index * 100 + 300}ms` }}>
                    {/* Project Title - Max 2 lines */}
                    <h3 className="text-2xl font-bold text-white line-clamp-3 transition-colors duration-300 overflow-hidden" style={{ display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', lineHeight: '1.3em', maxHeight: '3.9em' }}>{project.projTitle}</h3>

                    {/* Project Tagline - Max 3 lines */}
                    <span className="text-gray-400 text-sm leading-relaxed line-clamp-2 min-h-[2rem] overflow-hidden" style={{ display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', lineHeight: '1.4em', maxHeight: '2.8em' }}>
                        {project.projTagLine}
                    </span>
                    <ActionButton onClick={handleExpand} label="View Project" />
                </article>
            </main>
        </div>
    );
}, (prevProps, nextProps) => {
    return prevProps.project.id === nextProps.project.id && prevProps.index === nextProps.index;
});

ProjectCard.displayName = 'ProjectCard';

export default ProjectCard;