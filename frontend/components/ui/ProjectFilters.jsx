"use client";

function FilterPill({ label, count, isSelected, onClick }) {
  return (
    <button
      type="button"
      aria-pressed={isSelected}
      onClick={onClick}
      className={`shrink-0 whitespace-nowrap inline-flex items-center gap-2 px-3.5 sm:px-4 py-2 rounded-xl text-[11px] sm:text-xs font-bold uppercase tracking-[0.1em] border transition-all duration-200 cursor-pointer ${
        isSelected
          ? "bg-white text-black border-white shadow-[0_0_16px_rgba(255,255,255,0.2)]"
          : "bg-black/70 text-neutral-300 border-white/20 hover:border-white/60 hover:text-white"
      }`}
    >
      <span>{label}</span>
      <span
        className={`text-[11px] px-1.5 py-0.5 rounded-md font-bold ${
          isSelected
            ? "bg-black/15 text-black"
            : "bg-white/10 text-neutral-400"
        }`}
      >
        {count}
      </span>
    </button>
  );
}

export default function ProjectFilter({
  scope,
  onScopeChange,
  scopeCounts = {},
  kindFilters = [],
  selectedKind,
  onKindToggle,
  kindCounts = {},
}) {
  return (
    <div
      className="w-full mb-8 space-y-4"
      role="region"
      aria-label="Filter projects"
    >
      {/* Scope: Featured (default) & All */}
      <div className="w-full overflow-x-auto custom-scrollbar">
        <div className="flex items-center justify-start md:justify-center gap-2.5 flex-nowrap md:flex-wrap pb-1 px-1 w-max md:w-full mx-auto">
          {["Featured", "All"].map((item) => (
            <FilterPill
              key={item}
              label={item}
              count={scopeCounts[item] ?? 0}
              isSelected={scope === item}
              onClick={() => onScopeChange(item)}
            />
          ))}
        </div>
      </div>

      {/* Kind Group */}
      <div className="w-full overflow-x-auto custom-scrollbar">
        <div className="flex items-center justify-start md:justify-center gap-2 flex-nowrap md:flex-wrap pb-1 px-1 w-max md:w-full mx-auto">
          <span className="text-[10px] font-bold uppercase tracking-[0.1em] text-neutral-500 pr-1 shrink-0">
            Kind
          </span>
          {kindFilters.map((kind) => (
            <FilterPill
              key={kind}
              label={kind}
              count={kindCounts[kind] ?? 0}
              isSelected={selectedKind === kind}
              onClick={() => onKindToggle(kind)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
