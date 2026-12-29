"use client";

export default function ProjectFilter({
  categories,
  counts = {},
  selectedCategory,
  onCategoryChange,
}) {
  return (
    <div
      className="w-full mb-8 overflow-x-auto custom-scrollbar"
      role="tablist"
      aria-label="Filter projects by category"
    >
      <div className="flex items-center justify-start md:justify-center gap-2.5 flex-nowrap md:flex-wrap pb-2 px-1 w-max md:w-full mx-auto">
        {categories.map((category) => {
          const isSelected = selectedCategory === category;
          const count = counts[category] ?? 0;

          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => onCategoryChange(category)}
              className={`shrink-0 whitespace-nowrap inline-flex items-center gap-2 px-3.5 sm:px-4 py-2 rounded-xl text-[11px] sm:text-xs font-bold uppercase tracking-[0.1em] border transition-all duration-200 cursor-pointer ${
                isSelected
                  ? "bg-white text-black border-white shadow-[0_0_16px_rgba(255,255,255,0.2)]"
                  : "bg-black/70 text-neutral-300 border-white/20 hover:border-white/60 hover:text-white"
              }`}
            >
              <span>{category}</span>
              <span
                className={`text-[11px] px-1.5 py-0.5 rounded-md font-mono ${
                  isSelected
                    ? "bg-black/15 text-black"
                    : "bg-white/10 text-neutral-400"
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
