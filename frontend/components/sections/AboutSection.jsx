"use client";
import Image from "next/image";
import useAboutData from "@/frontend/lib/hooks/useAboutData";
import LoadingError from "../ui/LoadingError";
import useCachedImages from "@/frontend/lib/hooks/useCachedImages";
import { AboutSkeleton } from "../skeletons/Skeleton";

const services = [
  {
    number: "01",
    title: "Deep Learning & Computer Vision",
    details: "TensorFlow · CNNs · MediaPipe",
    image:
      "https://images.unsplash.com/photo-1664447972862-e26efc5b709f?auto=format&fit=crop&w=1200&q=80",
  },
  {
    number: "02",
    title: "LLMs & AI Reporting Systems",
    details: "Groq · Python · Automated Insights",
    image:
      "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1200&q=80",
  },
  {
    number: "03",
    title: "Data Pipelines & Systems Engineering",
    details: "FastAPI · PostgreSQL · OR-Tools",
    image:
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=80",
  },
  {
    number: "04",
    title: "End-to-End AI & Real-Time Web Apps",
    details: "Next.js · Supabase · Tailwind CSS",
    image:
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80",
  },
];

const serviceCardClassName =
  "group relative overflow-hidden flex flex-col justify-between text-left p-6 sm:p-8 min-h-[148px] sm:min-h-[168px] rounded-2xl bg-black border border-white/20 hover:border-white/60 hover:-translate-y-1 shadow-[0_8px_30px_rgba(0,0,0,0.5)] transition-all duration-300";

export default function About() {
  const { personal, tools, isLoading, error } = useAboutData();
  const { items: cachedTools, isLoading: isLoadingTools } = useCachedImages(tools, "iconUrl", { forceRefresh: false, maxWidth: 100 });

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
    <section id="about" className="relative w-full py-10 px-6 grid content-center justify-items-center gap-7" aria-label="About Me Section">

      {/* Services Grid — 2 per row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5 w-full">
        {services.map((service) => (
          <article key={service.number} className={serviceCardClassName}>
            {/* Subtle background image */}
            <Image
              src={service.image}
              alt=""
              fill
              sizes="(max-width: 640px) 100vw, 50vw"
              className="object-cover opacity-100 group-hover:opacity-35 group-hover:scale-105 transition-all duration-500 pointer-events-none select-none"
            />
            {/* Dark gradient overlay for clear text contrast */}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/75 to-black/55 pointer-events-none"
            />

            <span className="relative z-10 text-xs font-mono tracking-[0.2em] text-neutral-400 group-hover:text-white/80 transition-colors">
              {service.number}
            </span>
            <div className="relative z-10 space-y-2 pt-4">
              <h3 className="text-lg sm:text-xl lg:text-2xl font-bold tracking-tight text-white leading-snug">
                {service.title}
              </h3>
              <p className="text-xs sm:text-sm font-medium text-neutral-300 group-hover:text-white/90 transition-colors">
                {service.details}
              </p>
            </div>
          </article>
        ))}
      </div>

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

    </section>
  );
}
