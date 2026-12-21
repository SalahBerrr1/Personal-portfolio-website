'use client';

import { OctagonAlert } from 'lucide-react';
import { memo, useCallback, useMemo } from 'react';

const HighPriorityFallback = memo(function HighPriorityFallback({ componentName }) {
  const retry = useCallback(() => {
    window.location.reload();
  }, []);

  const classNames = useMemo(() => ({
    container: [
      "w-full py-3 px-4 bg-black/95 border border-red-800/60",
      "backdrop-blur-md grid content-center justify-items-center gap-3",
      "shadow-xl shadow-red-500/15 rounded-lg hover:shadow-red-500/25 transition-shadow duration-300"
    ].join(' '),
    button: [
      "bg-red-900/40 text-gray-100 w-full px-4 py-1.5 rounded-md text-sm",
      "border border-red-700/40 hover:bg-red-800/50 transition-all duration-200",
      "hover:scale-105 active:scale-95"
    ].join(' ')
  }), []);

  return (
    <main className='w-full p-2'>
      <section role="alert" aria-live="assertive" className={classNames.container}>
        <div className="flex items-center justify-center gap-2">
          <OctagonAlert size={20} strokeWidth={1.5} className='text-red-500' />
          <h3 className="text-red-400 font-semibold text-sm">{componentName} Failed</h3>
          <p className="text-red-300/70 text-[10px]">Critical functionality affected</p>

        </div>
        <button onClick={retry} className={classNames.button}>Reload</button>
      </section>
    </main>

  );
});

HighPriorityFallback.displayName = 'HighPriorityFallback';
export default HighPriorityFallback;