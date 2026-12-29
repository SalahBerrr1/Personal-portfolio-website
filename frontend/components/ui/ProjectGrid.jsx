"use client";
import { useCallback, useMemo, useState } from "react";
import { projectFilters } from "@/data/projects";
import ProjectCard from "./ProjectCard";
import ExpandedProjectCard from "./ExpandedProjectCard";
import ProjectFilter from "./ProjectFilters";
import DotsIndicator from "./DotsIndicator";

const DEFAULT_FILTERS = ["Featured", "All", "AI", "Web", "Hackathon", "Client"];

export default function ProjectGrid({ projects, toolsMap }) {
    const [expandedProjectId, setExpandedProjectId] = useState(null);
    const [selectedCategory, setSelectedCategory] = useState("Featured");

    const projectList = useMemo(() => {
        if (!projects) return [];
        if (Array.isArray(projects)) return projects;
        return [projects];
    }, [projects]);

    const categories = useMemo(
        () => projectFilters || DEFAULT_FILTERS,
        []
    );

    const categoryCounts = useMemo(() => {
        const counts = {};
        categories.forEach((cat) => {
            if (cat === "Featured") {
                counts[cat] = projectList.filter((p) => p.featured).length;
            } else if (cat === "All") {
                counts[cat] = projectList.length;
            } else {
                counts[cat] = projectList.filter(
                    (p) => Array.isArray(p.projCategory) && p.projCategory.includes(cat)
                ).length;
            }
        });
        return counts;
    }, [categories, projectList]);

    const filteredProjects = useMemo(() => {
        if (selectedCategory === "Featured") {
            return projectList.filter((project) => project.featured);
        }
        if (selectedCategory === "All") {
            return projectList;
        }
        return projectList.filter(
            (project) =>
                Array.isArray(project.projCategory) &&
                project.projCategory.includes(selectedCategory)
        );
    }, [projectList, selectedCategory]);

    const expandedIndex = useMemo(
        () => filteredProjects.findIndex((p) => p.id === expandedProjectId),
        [filteredProjects, expandedProjectId]
    );

    const closeExpanded = useCallback(() => {
        setExpandedProjectId(null);
    }, []);

    const currentCategoryIndex = useMemo(
        () => categories.findIndex((cat) => cat === selectedCategory),
        [categories, selectedCategory]
    );

    const goToSelectedCategory = useCallback(
        (index) => {
            if (index >= 0 && index < categories.length) {
                setSelectedCategory(categories[index]);
            }
        },
        [categories]
    );

    return (
        <div className="py-5 w-full min-w-0">
            <ProjectFilter
                categories={categories}
                counts={categoryCounts}
                selectedCategory={selectedCategory}
                onCategoryChange={setSelectedCategory}
            />
            <div className="py-5 grid grid-cols-2 md:flex md:flex-wrap items-stretch md:items-center justify-center gap-3 sm:gap-4 md:gap-5 px-0 w-full">
                {filteredProjects.map((project, index) => (
                    <article key={project.id} className="w-full min-w-0 md:w-auto flex justify-center">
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
            <DotsIndicator
                itemsList={categories}
                goToSpecificItem={goToSelectedCategory}
                currentIndex={currentCategoryIndex}
            />
        </div>
    );
}
