// frontend/components/LoadingOverlay.jsx
'use client';
import { useEffect, useState } from "react";

const MIN_DISPLAY_MS = 600;   // always show for at least 600ms — prevents flash
const FORCE_HIDE_MS = 4000;  // safety net: hide after 4s no matter what

export default function LoadingOverlay() {
    const [visible, setVisible] = useState(true);
    const [fading, setFading] = useState(false);

    useEffect(() => {
        let isMounted = true;
        const startTime = Date.now();

        const hide = () => {
            if (!isMounted || !visible) return;

            const elapsed = Date.now() - startTime;
            const waitMore = Math.max(0, MIN_DISPLAY_MS - elapsed);

            setTimeout(() => {
                if (!isMounted) return;
                // Start CSS fade-out, then unmount
                setFading(true);
                setTimeout(() => {
                    if (isMounted) setVisible(false);
                }, 500); // match transition duration below
            }, waitMore);
        };

        // Primary trigger — StarsBackground dispatches this when canvas is ready
        window.addEventListener('stars-ready', hide, { once: true });

        // Safety fallback — never block the user longer than FORCE_HIDE_MS
        const forceHide = setTimeout(hide, FORCE_HIDE_MS);

        return () => {
            isMounted = false;
            window.removeEventListener('stars-ready', hide);
            clearTimeout(forceHide);
        };
    }, []);

    if (!visible) return null;

    return (
        <section aria-label="Loading" className="fixed inset-0 z-[9999] bg-black grid w-full h-screnn content-center justify-items-center gap-3 overflow-hidden" style={{ transition: 'opacity 500ms ease', opacity: fading ? 0 : 1, pointerEvents: fading ? 'none' : 'auto', }}>
            <h1 className="text-3xl font-bold uppercase  w-full text-center">Salah Eddine Berredjem Portfolio</h1>
            <div className="flex items-center gap-2">
                {[0, 1, 2].map((i) => (
                    <div key={i} className="w-1.5 h-1.5 rounded-full bg-white animate-circles transition-all duration-300" style={{ animationDelay: `${i * 0.2}s` }} />
                ))}
            </div>
        </section>
    );
}