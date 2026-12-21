"use client";
import useExperData from "@/frontend/lib/hooks/useExperienceData";
import Loading from "../ui/Loading";
import TimelineItem from "../ui/TimelineItem";
import { Briefcase, Sparkles } from 'lucide-react';
import { ExperienceSkeleton } from "../skeletons/Skeleton";

export default function Experience() {
    const { experiences, isLoading, error } = useExperData();

    if (isLoading) {
        return (<ExperienceSkeleton />);
    }

    if (error) {
        return (<LoadingError error={error} />);
    }
    if (!experiences || experiences.length === 0) {
        return null;
    }
    return (
        <section id="experience" className="relative w-full py-5 px-6 grid content-center gap-5" aria-label="Work Experience and Education Timeline">
            {/* Header with reduced bottom margin */}
            <header className=" w-full grid content-start justify-items-center ">
                <article className="space-y-4 w-full  text-start">
                    <p className="text-gray-400 text-lg lg:text-xl font-medium">What I have accomplished</p>
                    <h2 className="text-4xl lg:text-5xl xl:text-6xl font-bold bg-gradient-to-r from-white via-blue-100 to-cyan-100 bg-clip-text text-transparent">My Journey</h2>
                </article>
            </header>

            {/* Timeline container - reduced spacing */}
            <div className="relative w-full space-y-10 lg:space-y-0" role="list">
                {experiences.map((experience, index) => (
                    <TimelineItem key={index} item={experience} index={index} />
                ))}
            </div>
        </section>
    );
}
