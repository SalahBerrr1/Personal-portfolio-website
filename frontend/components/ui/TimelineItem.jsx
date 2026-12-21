import { Calendar, Award, Briefcase, GraduationCap, Sparkles } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

// Memoize the date formatting function
const formatDate = (dateStr) => {
    if (!dateStr) return "Present";
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', {
        year: "numeric",
        month: "short"
    });
};

export default function TimelineItem({ item, index }) {
    const [isVisible, setIsVisible] = useState(false);
    const itemRef = useRef(null);

    const dateRange = `${formatDate(item.startDate)} - ${formatDate(item.endDate)}`;

    // For responsive layout - stack on mobile, alternate on desktop
    const isEven = index % 2 === 0;

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                }
            },
            {
                threshold: 0.1, // Trigger when 10% of item is visible
                rootMargin: '0px 0px -50px 0px' // Trigger slightly before item enters viewport
            }
        );

        if (itemRef.current) {
            observer.observe(itemRef.current);
        }

        return () => {
            if (itemRef.current) {
                observer.unobserve(itemRef.current);
            }
        };
    }, []);

    return (
        <article ref={itemRef} className={`relative group w-full transition-all duration-700 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`} style={{ transitionDelay: `${index * 150}ms` }} role="listitem" aria-label={`${item.name} at ${item.place}`}>
            {/* Timeline Line - Emerald gradient */}
            <div className="absolute hidden lg:block left-6 lg:left-1/2 top-0 bottom-0 w-0.5 bg-white lg:-translate-x-1/2" />

            {/* Timeline Node */}
            <div className="absolute hidden lg:block left-6 lg:left-1/2 top-8 lg:-translate-x-1/2 z-10">
                <div className="relative">
                    {/* Main Node - Emerald colors */}
                    <div className={`relative w-10 h-10 bg-black rounded-full border-4 border-gray-900 flex items-center justify-center shadow-md shadow-white/30 transition-all duration-500 ${isVisible ? 'scale-100' : 'scale-0'}`}>
                        {item.type === 'education' ? (
                            <GraduationCap className="w-4 h-4 text-white" aria-hidden="true" />
                        ) : (
                            <Briefcase className="w-4 h-4 text-white" aria-hidden="true" />
                        )}
                    </div>
                </div>
            </div>

            {/* Content Container - Full width with different alignments */}
            <div className="w-full">
                {/* Content Card - Takes full width, but content width varies */}
                <div className={`w-full ${isEven ? 'lg:pl-8 xl:pl-12' : 'lg:pr-8 xl:pr-12'}`}>
                    {/* Main Card Container - Controls left/right positioning on large screens */}
                    <div className={`w-full lg:w-[calc(50%-40px)] ${isEven ? 'lg:ml-auto lg:mr-[40px]' : 'lg:mr-auto lg:ml-[40px]'} transition-all duration-700 ${isVisible
                        ? 'opacity-100 translate-x-0'
                        : `opacity-0 ${isEven ? 'lg:translate-x-8' : 'lg:-translate-x-8'}`
                        }`}>
                        {/* Date Badge - Emerald theme */}
                        <div className={`mb-4 ${isEven ? 'lg:text-left' : 'lg:text-right'}`}>
                            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-transparent backdrop-blur-sm rounded-full border border-white shadow-sm shadow-white/70">
                                <Calendar strokeWidth={2.5} className="w-3 h-3 lg:w-4 lg:h-4 text-white" aria-hidden="true" />
                                <time className="text-xs lg:text-sm font-medium text-gray-200">
                                    {dateRange}
                                </time>
                            </div>
                        </div>

                        {/* Main Card - Full width of its container */}
                        <div className="relative group/card w-full">

                            {/* Card Content - Emerald accents */}
                            <div className="relative w-full border-[2px] border-white backdrop-blur-xl rounded-xl lg:rounded-2xl border-b-[8px] transition-all duration-300 border-b-white p-4 lg:p-6 shadow-lg lg:shadow-2xl shadow-emerald-900/20">
                                {/* Header */}
                                <header className="mb-4 pb-4 border-b  border-white">
                                    <h3 className="text-xl lg:text-2xl font-bold text-white mb-2">
                                        {item.name}
                                    </h3>
                                    <div className="flex items-center gap-2 text-gray-100">
                                        <p className="text-base lg:text-lg font-medium">
                                            {item.place}
                                        </p>
                                    </div>
                                </header>

                                {/* Description */}
                                <p className="text-gray-300 text-sm lg:text-base leading-relaxed mb-4 lg:mb-6">
                                    {item.desc}
                                </p>

                                {/* Key Achievements - Emerald theme */}
                                {item.keys && item.keys.length > 0 && (
                                    <section>
                                        <div className="flex items-center gap-2 mb-3 lg:mb-4">
                                            <h4 className="text-base lg:text-lg font-bold text-emerald-100">
                                                Key Achievements
                                            </h4>
                                        </div>

                                        <ul className="space-y-2 lg:space-y-3" role="list">
                                            {item.keys.map((point, idx) => (
                                                <li key={idx} className="flex items-start gap-2 lg:gap-3 text-gray-300">
                                                    <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-white flex-shrink-0" aria-hidden="true" />
                                                    <span className="flex-1 text-sm lg:text-base">{point}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </section>
                                )}

                                {/* Corner Accent - Emerald theme */}
                                <div className="absolute top-0 right-0 w-16 h-16 lg:w-24 lg:h-24 bg-gradient-to-br from-emerald-700/15 to-transparent rounded-bl-full opacity-0 group-hover/card:opacity-100 transition-opacity duration-500" />

                                {/* Bottom Accent */}
                                <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-emerald-700/50 to-transparent opacity-0 group-hover/card:opacity-100 transition-opacity duration-500" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </article>
    );
};