import { ArrowDownRight, ArrowUpRight, Eye } from "lucide-react";
import { Link as ScrollLink } from "react-scroll";

export default function CTAButton({ text }) {
  return (
    <ScrollLink to="project" smooth={true} duration={600} offset={-80} aria-label={text} tabIndex={0} className="border-[1px] h-12 w-full group border-white transition-all duration-200 rounded-xl overflow-hidden group/btn relative bg-gradient-to-br from-neutral-300 via-white to-neutral-300 cursor-pointer  active:px-16 active:translate-y-2 text-black font-normal flex items-center justify-center gap-2 px-6 py-3 shadow-[0_0_10px_rgba(255,255,255,0.5)]">
      <span className="relative text-center font-bold  group-hover:tracking-widest text-lg  tracking-wide  transition-all duration-300">
        {text}
      </span>
      <ArrowDownRight size={20} strokeWidth={2} className=" transform group-hover:-translate-x-4 group-hover:-translate-y-2 group-active:translate-x-8 group-active:translate-y-8 transition-all duration-300" aria-hidden="true" />
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover/btn:translate-x-full transition-transform duration-700" />
    </ScrollLink>
  );
}