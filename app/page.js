import ErrorBoundary from "@/frontend/components/fallbacks/ErrorBoundary";
import MediumPriorityFallback from "@/frontend/components/fallbacks/MediumPriorityFallback";
import About from "@/frontend/components/sections/AboutSection";
import Experience from "@/frontend/components/sections/ExperienceSection";
import Hello from "@/frontend/components/sections/HelloSection";
import Media from "@/frontend/components/sections/MediaSection";
import Project from "@/frontend/components/sections/ProjectsSection";
import ReadyToStart from "@/frontend/components/sections/ReadyToStart";
import { MediaSkeleton } from "@/frontend/components/skeletons/Skeleton";
import { Separator, ThreeDotsLoading } from "@/frontend/components/ui/UsedUis";
import { Suspense } from "react";
export default function HomeContent() {
  return (
    <main className="relative bg-transparent w-full min-h-screen overflow-hidden z-10 grid content-star justify-items-center gap-0">
      <div id="hero" className="w-full max-w-6xl">
        <ErrorBoundary componentName="Hello" fallback={<MediumPriorityFallback componentName="Hello Section" />}>
          <Hello />
        </ErrorBoundary>
      </div>

      <div id="media" className="w-full grid content-center justify-items-center max-w-6xl">
        <ErrorBoundary componentName="Media" fallback={<MediumPriorityFallback componentName="Media Section" />}>
          <Suspense fallback={<MediaSkeleton />}>
            <Media />
          </Suspense>
        </ErrorBoundary>
      </div>
      <Separator />

      <div id="about" className="w-full grid content-center justify-items-center max-w-6xl" >
        <ErrorBoundary componentName="About" fallback={<MediumPriorityFallback componentName="About Section" />}>
          <About />
        </ErrorBoundary>
      </div>
      <Separator />

      <div id="experience" className="w-full grid content-center justify-items-center max-w-6xl">
        <ErrorBoundary componentName="Experience" fallback={<MediumPriorityFallback componentName="Experience Section" />}>
          <Experience />
        </ErrorBoundary>
      </div>
      <div id="project" className="w-full grid content-center justify-items-center max-w-6xl">
        <ErrorBoundary componentName="Projects Section" fallback={<MediumPriorityFallback componentName="Projects Section" />}>
          <Suspense fallback={<MediumPriorityFallback componentName="Project Section" />}>
            <Project />
          </Suspense>
        </ErrorBoundary>
      </div>
      <div id="readyToStart" className="p-10 w-full grid content-center justify-items-center max-w-4xl">
        <ReadyToStart />
      </div>
    </main>
  );
}