"use client";
import { useCallback, useMemo, useState } from "react";
import { projectKindFilters } from "@/data/projects";
import ProjectCard from "./ProjectCard";
import ExpandedProjectCard from "./ExpandedProjectCard";
import ProjectFilter from "./ProjectFilters";

const DEFAULT_KIND_FILTERS = [
  "LLM",
  "Machine Learning",
  "Computer Vision",
  "Web",
];

export default function ProjectGrid({ projects, toolsMap }) {
  const [expandedProjectId, setExpandedProjectId] = useState(null);
  const [scope, setScope] = useState("Featured");
  const [selectedKind, setSelectedKind] = useState(null);

  const projectList = useMemo(() => {
    if (!projects) return [];
    if (Array.isArray(projects)) return projects;
    return [projects];
  }, [projects]);

  const kindFilters = useMemo(
    () => projectKindFilters || DEFAULT_KIND_FILTERS,
    []
  );

  // Base list for current scope (Featured or All)
  const scopedProjects = useMemo(() => {
    if (scope === "Featured") {
      return projectList.filter((p) => p.featured);
    }
    return projectList;
  }, [projectList, scope]);

  // Scope counts
  const scopeCounts = useMemo(
    () => ({
      Featured: projectList.filter((p) => p.featured).length,
      All: projectList.length,
    }),
    [projectList]
  );

  // Kind counts respect current scope
  const kindCounts = useMemo(() => {
    const counts = {};
    kindFilters.forEach((kind) => {
      counts[kind] = scopedProjects.filter(
        (p) => Array.isArray(p.projCategory) && p.projCategory.includes(kind)
      ).length;
    });
    return counts;
  }, [scopedProjects, kindFilters]);

  // Filtered result
  const filteredProjects = useMemo(() => {
    if (!selectedKind) return scopedProjects;
    return scopedProjects.filter(
      (project) =>
        Array.isArray(project.projCategory) &&
        project.projCategory.includes(selectedKind)
    );
  }, [scopedProjects, selectedKind]);

  const handleKindToggle = useCallback((kind) => {
    setSelectedKind((prev) => (prev === kind ? null : kind));
  }, []);

  const handleReset = useCallback(() => {
    setScope("Featured");
    setSelectedKind(null);
  }, []);

  const expandedIndex = useMemo(
    () => filteredProjects.findIndex((p) => p.id === expandedProjectId),
    [filteredProjects, expandedProjectId]
  );

  const closeExpanded = useCallback(() => {
    setExpandedProjectId(null);
  }, []);

  return (
    <div className="py-5 w-full min-w-0">
      <ProjectFilter
        scope={scope}
        onScopeChange={setScope}
        scopeCounts={scopeCounts}
        kindFilters={kindFilters}
        selectedKind={selectedKind}
        onKindToggle={handleKindToggle}
        kindCounts={kindCounts}
      />

      {filteredProjects.length === 0 ? (
        <div className="w-full py-16 px-6 rounded-2xl border border-white/15 bg-black/60 backdrop-blur-sm flex flex-col items-center justify-center text-center gap-4">
          <p className="text-xs sm:text-sm text-neutral-400 leading-[1.7]">
            No projects match the selected filters.
          </p>
          <button
            type="button"
            onClick={handleReset}
            className="px-5 py-2.5 rounded-xl bg-white text-black hover:bg-neutral-200 text-xs font-bold uppercase tracking-[0.1em] transition-colors cursor-pointer"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div className="py-5 grid grid-cols-2 md:flex md:flex-wrap items-start justify-center gap-3 sm:gap-4 md:gap-5 px-0 w-full">
          {filteredProjects.map((project, index) => (
            <article
              key={project.id}
              className="w-full min-w-0 md:w-auto flex justify-center"
            >
              <ProjectCard
                project={project}
                index={index}
                setExpandedProjectId={setExpandedProjectId}
              />
            </article>
          ))}
          {expandedIndex !== -1 && (
            <section>
              <ExpandedProjectCard
                project={filteredProjects[expandedIndex]}
                onClose={closeExpanded}
                toolsMap={toolsMap}
              />
            </section>
          )}
        </div>
      )}
    </div>
  );
}
