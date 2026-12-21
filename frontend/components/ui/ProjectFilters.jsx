"use client";
import { Filter, Check } from "lucide-react";

export default function ProjectFilter({ categories, selectedCategory, onCategoryChange }) {
    return (
        <main className="w-full grid content-center justify-items-center gap-3 max-w-4xl mx-auto mb-8">
            {/* Desktop Filter - Horizontal Pills */}
            <div className="hidden md:flex flex-wrap items-center justify-center gap-3">
                {categories.map((category) => {
                    const isSelected = selectedCategory === category;
                    return (
                        <button key={category} onClick={() => onCategoryChange(category)} className={`group relative px-6 py-3 rounded-xl backdrop-blur-md border-[1px]  text-sm font-semibold transition-all duration-300 ${isSelected ? "text-white bg-emerald-950/40 border-white border-[2px]" : "text-gray-300 hover:text-white border-neutral-700"}`} aria-pressed={isSelected} aria-label={`Filter by ${category}`}>
                            {/* Content */}
                            <span className="relative flex items-center gap-2">
                                {isSelected && (<Check strokeWidth={3} className="w-4 h-4 text-white" aria-hidden="true" />)}
                                {category}
                            </span>
                        </button>
                    );
                })}
            </div>

            {/* Mobile Filter - Enhanced Dropdown */}
            <div className="md:hidden w-full">
                <div className="relative">
                    <div className="relative bg-emerald-950/5 border-white  backdrop-blur-xl rounded-xl border overflow-hidden">
                        <select value={selectedCategory} onChange={(e) => onCategoryChange(e.target.value)} className="w-full px-12 py-4 bg-transparent text-white text-base font-medium appearance-none cursor-pointer focus:outline-none focus:ring-2 focus:ring-emerald-700/50 transition-all duration-300"
                            style={{
                                backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%23ffffff' stroke-width='1' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E")`,
                                backgroundRepeat: 'no-repeat',
                                backgroundPosition: 'right 1rem center',
                                backgroundSize: '1.5rem'
                            }}
                        >
                            {categories.map((category) => (
                                <option key={category} value={category} className="bg-black text-white py-2 hover:bg-emerald-900/30">
                                    {category}
                                </option>
                            ))}
                        </select>

                        {/* Selected Indicator */}
                        <div className="absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none">
                            <Check strokeWidth={3} className="w-4 h-4 text-white" aria-hidden="true" />
                        </div>
                    </div>
                </div>
            </div>

        </main>
    );
}