"use client";
import { useState } from "react";
import TestimonialsCarousel from "../ui/TestimonialsCarousel";
import useTestimonialsData from "@/frontend/lib/hooks/useTestimonialsData";
import useCachedImages from "@/frontend/lib/hooks/useCachedImages";
import Loading from "../ui/Loading";
import LoadingError from "../ui/LoadingError";

export default function Testimonials() {
  const { testimonials, stats, isLoading, error } = useTestimonialsData();

  const { items: cachedTestimonials, isLoading: isLoadingTestimonials } = useCachedImages(
    testimonials,
    "photo",
    {
      forceRefresh: false,
      maxWidth: 100,
    }
  );

  const [currentIndex, setCurrentIndex] = useState(0);

  const nextTestimonial = () => {
    if (cachedTestimonials && cachedTestimonials.length > 0) {
      setCurrentIndex((prev) => (prev + 1) % cachedTestimonials.length);
    }
  };

  const prevTestimonial = () => {
    if (cachedTestimonials && cachedTestimonials.length > 0) {
      setCurrentIndex(
        (prev) => (prev - 1 + cachedTestimonials.length) % cachedTestimonials.length
      );
    }
  };

  const goToTestimonial = (index) => {
    if (cachedTestimonials && cachedTestimonials.length > 0) {
      setCurrentIndex(index);
    }
  };

  const isLoadingTotal = isLoading || isLoadingTestimonials;

  if (isLoadingTotal) {
    return <Loading section="testimonials" text="Loading testimonials..." />;
  }

  if (error) {
    return <LoadingError error={error} />;
  }

  // If no testimonials, don't render the section at all
  if (!cachedTestimonials || cachedTestimonials.length === 0) {
    return null;
  }

  const currentCachedTestimonial = cachedTestimonials[currentIndex];

  if (!currentCachedTestimonial) {
    return null;
  }

  return (
    <section id="testimonials" className="relative w-full min-h-screen px-5 sm:px-8 md:px-16 grid z-0 content-center justify-items-center gap-16" aria-label="Client Testimonials">


      <main className="relative z-10 max-w-4xl content-start justify-items-center w-full mx-auto grid gap-3">
        {/* Header */}
        <header className="w-full grid content-start justify-items-center">
          <article className="space-y-4 w-full max-w-4xl pt-5 text-start">
            <p className="text-gray-400 text-lg lg:text-xl font-medium">Discover what clients say about their experience working with me</p>
            <h2 className="text-4xl lg:text-5xl xl:text-6xl font-bold text-white">Testimonials</h2>
          </article>
        </header>

        {/* Testimonial Carousel */}
        <section className="w-full grid content-center justify-items-center">
          <TestimonialsCarousel
            testimonials={testimonials}
            cachedTestimonials={cachedTestimonials}
            currentIndex={currentIndex}
            prevTestimonial={prevTestimonial}
            nextTestimonial={nextTestimonial}
            goToTestimonial={goToTestimonial}
          />
        </section>

      </main>
    </section>
  );
}