"use client";
import { useState, useMemo, useCallback } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { services, servicesHeader } from "@/data/services";
import { getProjectById } from "@/frontend/lib/data/projects";
import { createToolsMap } from "@/frontend/lib/data/tools";
import useAboutData from "@/frontend/lib/hooks/useAboutData";
import LoadingError from "../ui/LoadingError";
import useCachedImages from "@/frontend/lib/hooks/useCachedImages";
import { AboutSkeleton } from "../skeletons/Skeleton";
import ExpandedProjectCard from "../ui/ExpandedProjectCard";
import AboutSidebar from "./AboutSidebar";

export default function About() {
  const { personal, tools, isLoading, error } = useAboutData();
  const { items: cachedTools, isLoading: isLoadingTools } = useCachedImages(tools, "iconUrl", { forceRefresh: false, maxWidth: 100 });
  const [selectedProject, setSelectedProject] = useState(null);

  const toolsMap = useMemo(() => createToolsMap(tools || []), [tools]);

  const handleOpenProject = useCallback(async (projectId) => {
    if (!projectId) return;
    const project = await getProjectById(projectId);
    if (project) {
      setSelectedProject(project);
    }
  }, []);

  const handleCloseProject = useCallback(() => {
    setSelectedProject(null);
  }, []);

  const isLoadingTotal = isLoading || isLoadingTools;

  if (isLoadingTotal) {
    return <AboutSkeleton />;
  }

  if (error) {
    return <LoadingError error={error} />;
  }

  if (!personal) {
    return null;
  }

  const servicesList = services || [];

  return (
    <section
      id="about"
      className="relative w-full bg-black  py-16 sm:py-20 px-6"
      aria-label="About Me Section"
    >
      <div className="w-full grid grid-cols-1 lg:grid-cols-[2fr_3fr] gap-12 lg:gap-16 items-stretch">
        {/* Left Column: Languages, Education, Description, Scrolling Logo Strip */}
        <div className="order-2 lg:order-1 min-w-0 w-full h-full flex flex-col">
          <AboutSidebar cachedTools={cachedTools || []} />
        </div>

        {/* Right Column: What I build + 4 Service Rows */}
        <div className="order-1 lg:order-2 min-w-0 w-full h-full flex flex-col">
          {servicesList.length > 0 && (
            <div className="w-full h-full flex flex-col justify-between gap-6">
              <header className="space-y-1.5 text-left shrink-0">
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white">
                  {servicesHeader?.title || "What I build"}
                </h2>
                <p className="text-sm sm:text-base text-neutral-400">
                  {servicesHeader?.subtitle || "From data and models to deployed apps."}
                </p>
              </header>

              <ul className="w-full flex-1 flex flex-col justify-between divide-y divide-white/10 border-y border-white/10">
                {servicesList.map((service) => (
                  <li
                    key={service.number}
                    className="flex-1 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 sm:gap-5"
                  >
                    {/* Number + Title + Tech line */}
                    <div className="flex items-start gap-3.5 min-w-0">
                      <span className="text-xs font-mono tracking-[0.16em] text-neutral-500 pt-1 shrink-0">
                        {service.number}
                      </span>
                      <div className="space-y-1 min-w-0">
                        <h3 className="text-base sm:text-lg font-semibold tracking-tight text-white leading-snug">
                          {service.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-neutral-400">
                          {service.tech}
                        </p>
                      </div>
                    </div>

                    {/* 200x90px Project Preview Button (full width on mobile) */}
                    <button
                      type="button"
                      onClick={() => handleOpenProject(service.projectId)}
                      aria-label={`Open ${service.projectLabel} project`}
                      className="group relative w-full sm:w-[200px] h-[90px] shrink-0 rounded-xl overflow-hidden border border-white/20 hover:border-white/60 bg-neutral-950 text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white transition-colors duration-200"
                    >
                      {service.previewImage && (
                        <Image
                          src={service.previewImage}
                          alt=""
                          fill
                          sizes="(max-width: 640px) 100vw, 200px"
                          className="object-cover brightness-75 group-hover:brightness-100 group-hover:scale-105 transition-all duration-300 ease-out motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                        />
                      )}

                      {/* Dark overlay for text legibility */}
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/45 to-black/25 group-hover:from-black/70 group-hover:via-black/25 group-hover:to-black/10 transition-colors duration-300"
                      />

                      {/* Project Name + Arrow on top */}
                      <span className="relative z-10 w-full h-full p-3 flex items-end justify-between gap-2 text-white">
                        <span className="text-xs sm:text-sm font-semibold leading-tight drop-shadow">
                          {service.projectLabel}
                        </span>
                        <ArrowUpRight
                          size={16}
                          strokeWidth={2.25}
                          className="shrink-0 text-white/90 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200 motion-reduce:transition-none"
                          aria-hidden="true"
                        />
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>

      {/* Expanded Project Modal when clicking any project button */}
      {selectedProject && (
        <ExpandedProjectCard
          project={selectedProject}
          onClose={handleCloseProject}
          toolsMap={toolsMap}
        />
      )}
    </section>
  );
}
