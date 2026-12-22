import { ArrowRight } from "lucide-react";
import { Link as ScrollLink } from "react-scroll";

export default function CTAButton({ text }) {
  return (
    <ScrollLink
      to="project"
      smooth={true}
      duration={600}
      offset={-80}
      aria-label={text}
      tabIndex={0}
      className="group relative inline-flex items-center justify-center gap-2.5 h-12 w-full sm:w-auto px-7 rounded-xl bg-white text-black font-semibold text-sm sm:text-base cursor-pointer overflow-hidden shadow-[0_0_24px_rgba(255,255,255,0.18)] hover:bg-neutral-100 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200"
    >
      <span className="relative z-10 whitespace-nowrap">{text}</span>
      <ArrowRight
        size={17}
        strokeWidth={2.25}
        className="relative z-10 transition-transform duration-200 group-hover:translate-x-1"
        aria-hidden="true"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-black/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
    </ScrollLink>
  );
}
