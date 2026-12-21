'use client';

import { OctagonAlert } from 'lucide-react';
import { memo, useCallback, useMemo, useState } from 'react';

const WarningIcon = memo(() => (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
            d="M12 9v4m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
    </svg>
));
WarningIcon.displayName = 'WarningIcon';

const RefreshIcon = memo(() => (
    <svg className="w-[13px] h-[13px]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
            d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
    </svg>
));
RefreshIcon.displayName = 'RefreshIcon';

const LoadingSpinner = memo(() => (
    <span className="inline-block animate-spin text-[13px]">↻</span>
));
LoadingSpinner.displayName = 'LoadingSpinner';

const MediumPriorityFallback = memo(
    function MediumPriorityFallback({ componentName, onRetry, isRetrying }) {
        const [retryAttempted, setRetryAttempted] = useState(false);
        const [retryCount, setRetryCount] = useState(0);

        const reloadPage = useCallback(() => window.location.reload(), []);

        const handleRetry = useCallback(async () => {
            setRetryAttempted(true);
            setRetryCount(prev => prev + 1);
            try {
                await onRetry();
            } catch (error) {
                console.error(`Retry failed for ${componentName}:`, error);
            }
        }, [onRetry, componentName]);

        const footerText = useMemo(() => {
            if (!retryAttempted) return 'If this persists, try refreshing the page.';
            if (retryCount > 1) return `Tried ${retryCount} times. You can keep retrying or do a full refresh.`;
            return "The retry didn't resolve the issue. Try again or refresh.";
        }, [retryAttempted, retryCount]);

        const retryLabel = useMemo(() => {
            if (isRetrying) return <><LoadingSpinner /> Retrying…</>;
            if (!retryAttempted) return <><RefreshIcon /> Retry</>;
            return <><RefreshIcon /> Try again</>;
        }, [isRetrying, retryAttempted]);

        return (
            <main role="alert" aria-live="polite" aria-busy={isRetrying} className="grid content-center justify-items-center items-start gap-3 bg-white border border-black/10 rounded-xl p-8 mx-3 my-2 animate-[fadeUp_0.3s_ease]">
                {/* Header */}
                <div className="grid content-center justify-items-center items-start gap-3">
                    <OctagonAlert size={20} className='text-black mr-3' />

                    <h3 className="uppercase w-full flex items-center justify-center text-center font-bold text-[22px] leading-tight text-black">
                        {componentName} loading issue
                    </h3>
                    <p className="w-full text-center text-[13px] text-black/50 mt-0.5">
                        We're having difficulty rendering this component. This is usually a
                        temporary issue — retrying often resolves it without affecting the
                        rest of the page.
                    </p>
                </div>

                {/* Actions */}
                <div className="flex items-center justify-center gap-2.5 shrink-0 w-full flex-nowrap">
                    <button onClick={handleRetry} disabled={isRetrying} aria-label={`Retry w-full loading ${componentName}`} className="inline-flex w-[45%] shrink-0 items-center justify-center gap-1.5 bg-black text-white px-[18px] py-2.5 rounded-lg text-[13px] font-medium hover:opacity-80 disabled:opacity-40 transition-opacity duration-150">
                        {retryLabel}
                    </button>
                    <button onClick={reloadPage} aria-label="Refresh entire page" className="inline-flex w-[45%] shrink-0 items-center justify-center gap-1.5 bg-transparent text-black border border-black/20 px-[18px] py-2.5 rounded-lg text-[13px] font-normal hover:bg-black/4 transition-colors duration-150">
                        Full refresh
                    </button>
                </div>

                {/* Footer */}
                <div className="mt-5 flex items-center justify-center gap-2">
                    <span className="font-mono text-[10px] text-black/35 tracking-wide">
                        {footerText}
                    </span>
                </div>
            </main>
        );
    }
);

MediumPriorityFallback.displayName = 'MediumPriorityFallback';
export default MediumPriorityFallback;