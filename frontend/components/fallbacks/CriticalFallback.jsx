'use client';

import { memo, useCallback } from 'react';

const CrossIcon = memo(() => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
      d="M9.75 9.75l4.5 4.5m0-4.5l-4.5 4.5M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
));
CrossIcon.displayName = 'CrossIcon';

const RefreshIcon = memo(() => (
  <svg className="w-[13px] h-[13px]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
      d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
  </svg>
));
RefreshIcon.displayName = 'RefreshIcon';

const CriticalFallback = memo(function CriticalFallback() {
  const refreshPage = useCallback(() => window.location.reload(), []);

  return (
    <main
      role="alert"
      aria-live="assertive"
      aria-label="Critical error — page unavailable"
      className="min-h-screen flex items-center justify-center bg-transparent px-4"
    >
      <div
        className="
          w-full max-w-[440px]
          border bg-white border-black/10 rounded-xl
          p-10
          animate-[fadeUp_0.35s_ease]
        "
      >
        {/* Status row */}
        <div className="flex items-center justify-between mb-8">
          <span className="font-mono text-[10px] tracking-widest uppercase border border-black/12 rounded px-2 py-1 text-black">
            System error
          </span>
          <div className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-black animate-pulse" aria-hidden="true" />
            <span className="font-mono text-[10px] text-black/35">Unrecoverable</span>
          </div>
        </div>


        {/* Copy */}
        <h1 className="font-bold uppercase text-[26px]  leading-tight text-black mb-2">
          Critical system error
        </h1>
        <p className="text-[13px] text-black/55 leading-relaxed mb-7">
          The application has encountered an unrecoverable failure and cannot
          continue. A full page refresh is required to restore functionality.
        </p>

        {/* Action */}
        <button
          onClick={refreshPage}
          aria-label="Refresh page to recover"
          className="
            w-full flex items-center justify-center gap-2
            bg-black text-white
            px-5 py-3 rounded-lg
            text-[13px] font-medium
            hover:opacity-80 transition-opacity duration-150
            mb-2.5
          "
        >
          <RefreshIcon />
          Refresh page
        </button>

        <hr className="border-none border-t border-black/8 my-6" />

        {/* Footer */}
        <div className="flex items-center justify-between">
          <span className="font-mono text-[10px] text-black/35 tracking-wide">
            Check your connection if this persists.
          </span>
          <span className="font-mono text-[10px] text-black/35 bg-black/4 border border-black/8 rounded px-1.5 py-0.5">
            ERR_CRITICAL
          </span>
        </div>
      </div>
    </main>
  );
});

CriticalFallback.displayName = 'CriticalFallback';
export default CriticalFallback;