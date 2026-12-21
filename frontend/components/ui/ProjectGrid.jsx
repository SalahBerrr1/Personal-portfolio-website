"use client";
import { useCallback, useMemo, useState } from "react";
import ProjectCard from "./ProjectCard";
import ExpandedProjectCard from "./ExpandedProjectCard";
import ProjectFilter from "./ProjectFilters";
import DotsIndicator from "./DotsIndicator";

export default function ProjectGrid({ projects, toolsMap }) {
    const [expandedProjectId, setExpandedProjectId] = useState(null);
    const [selectedCategory, setSelectedCategory] = useState("All");
    const projectList = useMemo(() => {
        if (!projects) return [];
        if (Array.isArray(projects)) return projects;
        return [projects]; // If single object, wrap in array
    }, [projects]);

    const categories = useMemo(() => {
        const allCategories = new Set(["All"]); // Always include "All" option
        projectList.forEach(project => {
            if (project.projCategory && Array.isArray(project.projCategory)) {
                project.projCategory.forEach(cat => allCategories.add(cat));
            }
        });
        return Array.from(allCategories);
    }, [projectList]);
    const filteredProjects = useMemo(() => {
        if (selectedCategory === "All") return projectList;
        return projectList.filter(project =>
            project.projCategory &&
            project.projCategory.includes(selectedCategory)
        );
    }, [projectList, selectedCategory]);



    const expandedIndex = useMemo(() =>
        filteredProjects.findIndex((p) => p.id === expandedProjectId),
        [filteredProjects, expandedProjectId]
    );
    const setExpandedProjectIdCallback = useCallback((id) => {
        setExpandedProjectId(id);
    }, []);

    const closeExpanded = useCallback(() => {
        setExpandedProjectId(null);
    }, []);


    const currentCategoryIndex = useMemo(() => {
        return categories.findIndex(cat => cat === selectedCategory);
    }, [categories, selectedCategory]);


    const goToSelectedCategory = useCallback((index) => {
        if (index >= 0 && index < categories.length) {
            setSelectedCategory(categories[index]);
        }
    }, [categories]);



    const mainContent = useMemo(() => {
        return (
            <main className="py-5 grid md:flex md:flex-wrap items-center justify-center gap-5 px-0">
                {filteredProjects.map((project) => (
                    <article key={project.id}>
                        <ProjectCard project={project} setExpandedProjectId={setExpandedProjectId} />
                    </article>
                ))}
                {expandedIndex != -1 && (
                    <section>
                        <ExpandedProjectCard project={filteredProjects[expandedIndex]} onClose={closeExpanded} toolsMap={toolsMap} />
                    </section>
                )}
            </main>
        )
    }, [expandedIndex, filteredProjects, closeExpanded, setExpandedProjectIdCallback, toolsMap]);
    return (
        <main className="py-5">
            <ProjectFilter categories={categories} selectedCategory={selectedCategory} onCategoryChange={setSelectedCategory} />
            {mainContent}
            <DotsIndicator itemsList={categories} goToSpecificItem={goToSelectedCategory} currentIndex={currentCategoryIndex} />
        </main>);
}