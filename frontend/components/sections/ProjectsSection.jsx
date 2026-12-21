//frontend/components/sections/ProjectSection.jsx
"use client";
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
    <section id="project" className="relative w-full py-5 px-6 grid content-center gap-5" aria-label="Recent Projects Showcase">
      {/* Header */}
      <header className="space-y-4 w-full max-w-4xl pt-5 text-start">
        <p className="text-gray-400 text-lg lg:text-xl font-medium">What I have created</p>
        <h2 className="text-4xl lg:text-5xl xl:text-6xl font-bold text-white">My Recent Project</h2>
      </header>

      {/* Projects Grid */}
      <ProjectGrid projects={projects} toolsMap={toolsMap} />
    </section>
  );
}