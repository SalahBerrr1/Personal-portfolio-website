"use client";
import { Quote, Star, Sparkles, CheckCircle2, User } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

export default function TestimonialCard({ testimonial, cachedTestimonial }) {
  const [isVisible, setIsVisible] = useState(false);
  const cardRef = useRef(null);

  // Safe image URL check
  const hasValidPhoto = cachedTestimonial?.photo &&  cachedTestimonial.photo.trim() !== '' &&  cachedTestimonial.photo !== '""';
  
  // Fallback initials
  const getInitials = (name) => {
    if (!name) return '?';
    return name.split(' ').map(word => word.charAt(0)).join('').toUpperCase().substring(0, 2);
  };

  // Intersection Observer for scroll animation
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      {
        threshold: 0.2,
        rootMargin: '0px 0px -50px 0px'
      }
    );

    if (cardRef.current) {
      observer.observe(cardRef.current);
    }

    return () => {
      if (cardRef.current) {
        observer.unobserve(cardRef.current);
      }
    };
  }, []);

  return (
    <article  ref={cardRef} className={`relative group  grid content-center justify-items-center w-full transition-all duration-700 ease-out ${ isVisible   ? 'opacity-100 translate-y-0 scale-100'   : 'opacity-0 translate-y-12 scale-95'}`} aria-label={`Testimonial from ${testimonial.name}`}>
      {/* Glowing Background Effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-900/10 via-emerald-800/10 to-emerald-700/10 rounded-3xl blur-2xl opacity-0 group-hover:opacity-30 transition-opacity duration-500" />
      
      {/* Main Card */}
      <div className="relative bg-gradient-to-br w-full md:w-[450px] xl:w-[500px] from-gray-900/95 via-gray-800/95 to-gray-900/95 backdrop-blur-xl rounded-3xl border border-emerald-900/40 overflow-hidden shadow-2xl shadow-emerald-900/20">
        {/* Animated Border Gradient */}
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-900/0 via-emerald-700/40 to-emerald-900/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        
        {/* Content Container */}
        <div className="relative z-10 p-6 w-full grid content-start justify-items-start gap-6">
          {/* Top Section: Quote Icon & Rating */}
          <header  className={`flex items-center justify-start gap-5 transition-all duration-600 ${  isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4'}`} style={{ transitionDelay: '200ms' }}>
            {/* Floating Quote Icon */}
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-emerald-700 to-emerald-600 blur-xl opacity-50 animate-pulse" />
              <Quote className="w-8 h-8 text-emerald-400" aria-hidden="true" />
            </div>

            {/* Rating Stars */}
            <div   className="flex gap-1"   role="img"   aria-label={`Rating: ${testimonial.rating || 5} out of 5 stars`}>
              {[...Array(5)].map((_, i) => (
                <div  key={i}  className={`relative transition-all duration-500 ${  isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-0'}`} style={{ transitionDelay: `${300 + i * 50}ms` }}>
                  <Star  className={`w-3 h-3 transition-all duration-300 ${  i < (testimonial.rating || 5)  ? "text-white fill-white drop-shadow-[0_0_8px_rgba(110,231,183,0.5)]"   : "text-gray-600 fill-transparent"}`} aria-hidden="true"/>
                </div>
              ))}
            </div>
          </header>

          {/* Testimonial Text */}
          <blockquote  className={`transition-all duration-700 ${   isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`} style={{ transitionDelay: '400ms' }}>
            <p className="text-gray-200 text-lg md:text-xl lg:text-2xl leading-relaxed font-light tracking-wide">
              "{testimonial.text || testimonial.comment || "No testimonial text available"}"
            </p> 
          </blockquote>

          {/* Bottom Section: Client Info & Image */}
          <footer className={`flex items-center w-full flex-wrap gap-6 pt-8 border-t border-emerald-900/30 transition-all duration-700 ${  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`} style={{ transitionDelay: '600ms' }}>
            {/* Client Image with Glow Effect */}
            <figure className=" flex-shrink-0 group/avatar relative w-12 h-12 md:w-20 md:h-20">
              {/* Glow Ring */}              
              <div className="absolute inset-0 bg-gradient-to-br from-emerald-900 to-emerald-700 rounded-2xl shadow-lg shadow-emerald-900/50" />
              {/* Image Container */}
              <div className="absolute inset-[2px] rounded-2xl overflow-hidden">
                {hasValidPhoto ? (
                  <Image  src={cachedTestimonial.photo}  alt={`Portrait of ${testimonial.name}`}  fill className="object-cover transform group-hover/avatar:scale-110 transition-transform duration-500" sizes="96px" onError={(e) => { e.target.style.display = 'none'; const parent = e.target.parentElement;
                      parent.innerHTML = `
                        <div class="w-full h-full bg-gradient-to-br from-emerald-900 to-emerald-700 rounded-2xl flex items-center justify-center">
                          <span class="text-emerald-50 font-bold text-xl">
                            ${getInitials(testimonial.name)}
                          </span>
                        </div>
                      `;
                    }}
                  />
                ) : (
                  // Fallback to initials or icon
                  <div className="w-full h-full bg-gradient-to-br from-emerald-900 to-emerald-700 rounded-2xl flex items-center justify-center shadow-inner shadow-emerald-900/30">
                    {testimonial.name ? (
                      <span className="text-emerald-50 font-bold text-xl">
                        {getInitials(testimonial.name)}
                      </span>
                    ) : (
                      <User className="w-10 h-10 text-emerald-100 opacity-80" />
                    )}
                  </div>
                )}
              </div>
            </figure>

            {/* Client Details */}
            <div className="flex-1 flex-wrap w-full min-w-0">
              <h3 className="text-xl flex flex-wrap md:text-2xl font-bold text-white mb-1">
                {testimonial.name || "Anonymous"}
              </h3>
              <p className="text-gray-400 flex flex-wrap text-sm md:text-base items-center gap-2">
                <span className="flex flex-wrap">{testimonial.job || testimonial.position || "Client"}</span>
              </p>
            </div>

            {/* Decorative Element */}
            <div className="hidden lg:flex items-center gap-1 opacity-20 group-hover:opacity-40 transition-opacity duration-300">
              {[...Array(3)].map((_, i) => (
                <div   key={i}   className="w-1 h-1 rounded-full bg-gradient-to-r from-emerald-500 to-emerald-400"  style={{ animationDelay: `${i * 0.2}s` }}/>
              ))}
            </div>
          </footer>
        </div>

        {/* Corner Accents */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-emerald-900/30 to-transparent rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-gradient-to-tr from-emerald-700/30 to-transparent rounded-tr-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      </div>
    </article>
  );
}