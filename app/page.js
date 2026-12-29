import ErrorBoundary from "@/frontend/components/fallbacks/ErrorBoundary";
import MediumPriorityFallback from "@/frontend/components/fallbacks/MediumPriorityFallback";
import About from "@/frontend/components/sections/AboutSection";
import CertificatesSection from "@/frontend/components/sections/CertificatesSection";
import ContactSection from "@/frontend/components/sections/ContactSection";
import Hello from "@/frontend/components/sections/HelloSection";
import LinkedInSection from "@/frontend/components/sections/LinkedInSection";
import Media from "@/frontend/components/sections/MediaSection";
import Project from "@/frontend/components/sections/ProjectsSection";
import { MediaSkeleton } from "@/frontend/components/skeletons/Skeleton";
import { Separator } from "@/frontend/components/ui/UsedUis";
import { Suspense } from "react";

export default function HomeContent() {
  return (
    <div className="relative bg-transparent w-full min-w-0 min-h-screen overflow-x-clip z-10 flex flex-col items-stretch gap-0">
      <div id="hero" className="w-full min-w-0">
        <ErrorBoundary componentName="Hello" fallback={<MediumPriorityFallback componentName="Hello Section" />}>
          <Hello />
        </ErrorBoundary>
      </div>

      <div id="about" className="w-full min-w-0">
        <ErrorBoundary componentName="About" fallback={<MediumPriorityFallback componentName="About Section" />}>
          <About />
        </ErrorBoundary>
      </div>
      <Separator />

      <div id="project" className="w-full min-w-0">
        <ErrorBoundary componentName="Projects Section" fallback={<MediumPriorityFallback componentName="Projects Section" />}>
          <Suspense fallback={<MediumPriorityFallback componentName="Project Section" />}>
            <Project />
          </Suspense>
        </ErrorBoundary>
      </div>
      <Separator />

      <div id="from-linkedin" className="w-full min-w-0">
        <ErrorBoundary componentName="From LinkedIn" fallback={<MediumPriorityFallback componentName="From LinkedIn Section" />}>
          <LinkedInSection />
        </ErrorBoundary>
      </div>

      <div id="media" className="w-full min-w-0">
        <ErrorBoundary componentName="Media" fallback={<MediumPriorityFallback componentName="Media Section" />}>
          <Suspense fallback={<MediaSkeleton />}>
            <Media />
          </Suspense>
        </ErrorBoundary>
      </div>
      <Separator />

      <div id="certificates" className="w-full min-w-0">
        <ErrorBoundary componentName="Certificates & Attestations" fallback={<MediumPriorityFallback componentName="Certificates & Attestations Section" />}>
          <CertificatesSection />
        </ErrorBoundary>
      </div>

      <div id="contact" className="w-full min-w-0">
        <ErrorBoundary componentName="Contact" fallback={<MediumPriorityFallback componentName="Contact Section" />}>
          <ContactSection />
        </ErrorBoundary>
      </div>
    </div>
  );
}
