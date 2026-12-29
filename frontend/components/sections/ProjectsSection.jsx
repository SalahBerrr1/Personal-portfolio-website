//frontend/components/sections/ProjectSection.jsx
"use client";
import { FolderGit2 } from "lucide-react";
import useProjectsData from "@/frontend/lib/hooks/useProjectsData";
import ProjectGrid from "../ui/ProjectGrid";
import LoadingError from "../ui/LoadingError";
import { ProjectSkeleton } from "../skeletons/Skeleton";

export default function Project() {
  const { projects, toolsMap, isLoading, error } = useProjectsData();

  if (isLoading) {
    return <ProjectSkeleton />;
  }

  if (error) {
    return <LoadingError error={error} />;
  }

  if (!projects || projects.length === 0) {
    return null;
  }

  return (
    <section id="project" className="relative w-full min-w-0 py-5 px-6 flex flex-col gap-5" aria-label="Recent Projects Showcase">
      {/* Header */}
      <header className="space-y-3 w-full pt-5 text-start">
        <FolderGit2 className="w-5 h-5 text-white/80" aria-hidden="true" />
        <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold tracking-tight text-white">
          Projects
        </h2>
      </header>

      {/* Projects Grid */}
      <ProjectGrid projects={projects} toolsMap={toolsMap} />
    </section>
  );
}