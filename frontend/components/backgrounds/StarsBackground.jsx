"use client";
import { useCallback, useEffect, useState, useMemo } from "react";
import Particles from "react-tsparticles";
import { loadSlim } from "tsparticles-slim";

export default function StarsBackground() {


    const [isVisible, setIsVisible] = useState(false);

    const particlesInit = useCallback(async (engine) => {
        await loadSlim(engine);
    }, []);

    // ✅ Fires once tsparticles canvas is fully ready — signals LoadingOverlay
    const particlesLoaded = useCallback(() => {
        window.dispatchEvent(new Event('stars-ready'));
    }, []);

    useEffect(() => {
        const timer = setTimeout(() => {
            setIsVisible(true);
        }, 500);

        const handleInteraction = () => {
            setIsVisible(true);
            document.removeEventListener('mousemove', handleInteraction);
            document.removeEventListener('click', handleInteraction);
        };

        document.addEventListener('mousemove', handleInteraction, { once: true });
        document.addEventListener('click', handleInteraction, { once: true });

        return () => {
            clearTimeout(timer);
            document.removeEventListener('mousemove', handleInteraction);
            document.removeEventListener('click', handleInteraction);
        };
    }, []);

    const particlesOptions = useMemo(() => ({
        background: { color: { value: "#000000" } },
        fpsLimit: 60,
        interactivity: {
            events: {
                onHover: {
                    enable: true,
                    mode: "grab",
                    parallax: { enable: true, force: 60, smooth: 10 }
                },
                onClick: {
                    enable: true,
                    mode: "push"
                },
                resize: { enable: false }
            },
            modes: {
                grab: {
                    distance: 100,
                    links: {
                        blink: false,
                        consent: false,
                        opacity: 0.5,
                        color: "#ffffff"
                    }
                },
                push: { quantity: 3 }
            }
        },
        particles: {
            color: { value: "#ffffff" },
            move: {
                enable: true,
                speed: 0.3,
                direction: "none",
                random: true,
                straight: false,
                outModes: { default: "out" },
                attract: {
                    enable: true,
                    rotate: { x: 600, y: 1200 }
                }
            },
            number: {
                value: 30,
                density: { enable: true, area: 100 }
            },
            opacity: {
                value: { min: 0.1, max: 0.6 },
                animation: { enable: true, speed: 0.3, sync: false }
            },
            shape: { type: "triangle" },
            size: {
                value: { min: 0.1, max: 3.0 }
            },
            wobble: { enable: true, distance: 10, speed: 0.1 }
        },
        detectRetina: true,
        motion: {
            reduce: { factor: 1, value: true }
        }
    }), []);

    if (!isVisible) {
        return <div className="fixed inset-0 -z-10 bg-gradient-to-br from-black to-gray-900" />;
    }

    return (
        <main className="fixed inset-0 -z-10 bg-gradient-to-br from-black to-gray-900">
            <Particles
                id="tsparticles"
                init={particlesInit}
                loaded={particlesLoaded}  // ✅ dispatches 'stars-ready' here
                options={particlesOptions}
                className="opacity-100"
            />
        </main>
    );
}