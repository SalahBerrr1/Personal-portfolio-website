import { ArrowUpRight } from "lucide-react";
import { memo } from "react";

const ActionButton = memo(function ActionButton({ onClick, label }) {
    return (
        <button aria-label={`View ${label} `} onClick={onClick} className={`active:scale-90 border-[1px] border-black transition-all duration-200 rounded-md  w-full mt-4 overflow-hidden group/btn relative  bg-white text-black  flex items-center justify-center gap-3 px-6 py-3 font-bold `}>
            <span className="group-hover/btn:tracking-wider transition-all duration-300">
                {label}
            </span>
            <ArrowUpRight className="w-5 h-5 group-hover/btn:-translate-x-4 group-hover/btn:translate-y-2 group-active/btn:translate-x-10 group-active/btn:-translate-y-10 transform transition-transform duration-300" />
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-emerald-950/50 to-transparent -translate-x-full group-hover/btn:translate-x-full transition-transform duration-700" />
        </button>
    )
})

ActionButton.displayName = "ActionButton";

export default ActionButton;