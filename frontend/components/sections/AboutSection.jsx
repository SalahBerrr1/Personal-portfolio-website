"use client";
import { CheckCircle } from "lucide-react";
import useAboutData from "@/frontend/lib/hooks/useAboutData";
import Loading from "../ui/Loading";
import LoadingError from "../ui/LoadingError";
import useCachedImages from "@/frontend/lib/hooks/useCachedImages";
import { useMemo } from "react";
import { AboutSkeleton } from "../skeletons/Skeleton";
import ButtonSer from "../ui/ButtonService";

export default function About() {
  const { personal, services, tools, stats, isLoading, error } = useAboutData();
  const { items: cachedTools, isLoading: isLoadingTools } = useCachedImages(tools, "iconUrl", { forceRefresh: false, maxWidth: 100, });

  const visibleStats = useMemo(() => {
    if (!stats) return [];

    const statsArray = [];

    if (stats.projectCount > 0) {
      statsArray.push({ value: `${stats.projectCount}+`, label: 'Projects', color: 'text-blue-400' });
    }

    if (stats.expYears > 0) {
      statsArray.push({ value: `${stats.expYears}+`, label: 'Years Experience', color: 'text-cyan-400' });
    }

    if (stats.totalTestimonials > 0) {
      statsArray.push({ value: `${stats.averageRating}/5`, label: 'Client Satisfaction', sublabel: `(${stats.totalTestimonials} testimonials)`, color: 'text-yellow-400' });
    }

    return statsArray;
  }, [stats]);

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

  return (
    <section id="about" className="relative w-full px-6 grid content-center py-10 justify-items-center gap-7" aria-label="About Me Section">

      {/* Tools & Technologies */}
      {cachedTools && cachedTools.length > 0 && (
        <section className="overflow-hidden rounded-lg whitespace-nowrap w-full py-3 border-[1px] border-white" aria-label="List of tools" role="list">
          <article className='inline-flex gap-4 animate-scroll-reverse' style={{ animationDuration: `${cachedTools.length * 1.5}s` }}>
            {/* First set of tools */}
            {cachedTools.map((tool, index) => (
              <div key={`tool-1-${index}`} role="img" aria-label={`${tool.toolName} icon`} className='rounded-lg w-[50px] h-[50px] bg-gray-100 border-[1px] border-white flex items-center justify-center p-1 transition-all duration-500 ease-out group hover:scale-[1.4] hover:bg-black flex-shrink-0'>
                <img src={tool.cachedImageUrl} alt={`${tool.name} icon`} loading="lazy" className="w-full h-full object-contain group-hover:opacity-[0.3] transition-opacity duration-300" />
                <span className="text-xs text-emerald-950 bg-gray-100 p-1 rounded-sm absolute hidden group-hover:block shadow-[0_0_10px_#000000]">
                  {tool.name}
                </span>
              </div>
            ))}
            {/* Duplicate set for seamless loop */}
            {cachedTools.map((tool, index) => (
              <div key={`tool-2-${index}`} role="img" aria-label={`${tool.toolName} icon`} className='rounded-lg w-[50px] h-[50px] bg-gray-100 border-[1px] border-white flex items-center justify-center p-1 transition-all duration-500 ease-out group hover:scale-[1.4] hover:bg-black flex-shrink-0'>
                <img src={tool.cachedImageUrl} alt={`${tool.name} icon`} loading="lazy" className="w-full h-full object-contain group-hover:opacity-[0.3] transition-opacity duration-300" />
                <span className="text-xs text-emerald-950 bg-gray-100 p-1 rounded-sm absolute hidden group-hover:block shadow-[0_0_10px_#000000]">
                  {tool.name}
                </span>
              </div>
            ))}
          </article>
        </section>
      )}

      {/* Stats */}
      {visibleStats.length > 0 && (
        <footer className='grid-cols-3 grid gap-3 w-full'>
          {visibleStats.map((stat, index) => {
            return (
              <article key={index} style={{ transitionDelay: `${index * 150}ms` }} className='relative group h-20 w-full flex flex-col items-center justify-center bg-transparent backdrop-blur-md rounded-lg border border-white/50 transition-all duration-700 ease-out'>
                <span className="text-2xl md:text-3xl font-bold text-white mb-1">
                  {stat.value}
                </span>
                <p className="text-white text-sm font-medium">{stat.label}</p>
              </article>
            );
          })}
        </footer>
      )}
      <p className="text-lg md:text-xl  w-full text-center text-gray-300">
        {personal?.description || 'Passionate about creating amazing digital experiences'}
      </p>
      {/* Services */}
      {services && services.length > 0 && (
        <section className="w-full flex flex-wrap items-center justify-between gap-2 p-2 border-[1px] border-white rounded-lg">
          <h2 className="text-md font-bold  w-max px-1 text-start bg-white text-black">Specialized In:</h2>
          <div className="flex flex-wrap gap-3 items-center justify-center">
            {services.map((service, index) => (
              <ButtonSer key={index} name={service.name} Icon={CheckCircle} />
            ))}
          </div>
        </section>
      )}
    </section>
  );
}