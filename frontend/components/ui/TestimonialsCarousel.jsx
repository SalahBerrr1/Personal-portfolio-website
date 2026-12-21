"use client";
import { ChevronLeft, ChevronRight } from "lucide-react";
import TestimonialCard from "./TestimonialCard";
import DotsIndicator from "./DotsIndicator";
import { useEffect, useRef, useState } from "react";

export default function TestimonialsCarousel({testimonials,cachedTestimonials,currentIndex,prevTestimonial,nextTestimonial,goToTestimonial}) {
  const [isVisible, setIsVisible] = useState(false);
  const carouselRef = useRef(null);
  
  const totalTestimonials = testimonials.length;
  const showButtons = totalTestimonials > 1;

  // Intersection Observer for scroll animation
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -80px 0px'
      }
    );

    if (carouselRef.current) {
      observer.observe(carouselRef.current);
    }

    return () => {
      if (carouselRef.current) {
        observer.unobserve(carouselRef.current);
      }
    };
  }, []);
  
  return (
    <main  ref={carouselRef} className="w-full grid content-start justify-items-center gap-3">
      {/* Dots Indicator - Only show if multiple testimonials */}
      {showButtons && (
        <div  className={`transition-all duration-700 ${   isVisible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-4 scale-90' }`} style={{ transitionDelay: '800ms' }}>
          <DotsIndicator  itemsList={testimonials}  goToSpecificItem={goToTestimonial}  currentIndex={currentIndex}/>
        </div>
      )}
      {/* Main carousel container */}
      <section  className={`relative w-full max-w-3xl flex items-center justify-center gap-0  transition-all duration-700 ease-out ${  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`} aria-label="Testimonials Carousel">
        {/* Arrows positioned over the content */}
        {showButtons && (
          <div className=" flex items-center justify-center gap-0">
            <button  onClick={prevTestimonial}  className={`p-1 md:p-3 rounded-full bg-white/5  backdrop-blur-sm border border-white/10 hover:bg-white/10 transition-all duration-500 shadow-lg hover:scale-105 active:scale-95 z-10 ${ isVisible ? 'opacity-100 -translate-x-0' : 'opacity-0 -translate-x-8'}`}  style={{ transitionDelay: '200ms' }} aria-label="Previous testimonial">
              <ChevronLeft size={20} />
            </button>
            
            {/* Testimonial card with subtle transition effect */}
            <article  className={`transition-all w-full grid content-start justify-items-center duration-500 ${  showButtons ? 'px-1' : 'px-0'}`}>
              <TestimonialCard   testimonial={testimonials[currentIndex]}   cachedTestimonial={cachedTestimonials[currentIndex]}/>
            </article>
            
            <button  onClick={nextTestimonial}  className={`p-1 md:p-3 rounded-full bg-white/5 backdrop-blur-sm border border-white/10 hover:bg-white/10 transition-all duration-500 shadow-lg hover:scale-105 active:scale-95 z-10 ${   isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'}`} style={{ transitionDelay: '200ms' }} aria-label="Next testimonial">
              <ChevronRight size={20} />
            </button>
          </div>
        )}
      </section>
      
      
    </main>
  );
}