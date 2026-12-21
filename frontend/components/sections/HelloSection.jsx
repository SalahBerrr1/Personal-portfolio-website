"use client";
import { Box, Brain, ChartNoAxesGantt, CheckCircle, Code2, Cpu, Database, Download, Github, Palette, Triangle } from "lucide-react";
import TypingAnimation from "../animations/TypingAnimation";
import useHelloData from "@/frontend/lib/hooks/useHelloData";
import LoadingError from "../ui/LoadingError";
import { HelloSkeleton } from "../skeletons/Skeleton";
import CTAButton from "../ui/CTAButton";
import Link from "next/link";
import { memo } from "react";
import ButtonSer from "../ui/ButtonService";

const techStack = [
    { name: "Next JS 14+", icon: Box },
    { name: "Java Script", icon: Code2 },
    { name: "Tailwind CSS", icon: ChartNoAxesGantt },
    { name: "Supabase", icon: Database },
    { name: "Git", icon: Github },
    { name: "Vercel", icon: Triangle }
];



export default function Hello() {
    const { personal, isLoading, error } = useHelloData();
    if (isLoading) {
        return <HelloSkeleton techStack={techStack} />;
    }

    if (error) {
        return <LoadingError error={error} />;
    }

    if (!personal) {
        return null;
    }
    return (
        <main id="hello" className="w-full min-h-screen px-5 grid content-center  justify-items-center gap-24 pt-20 pb-4">
            <p className="text-[30px] ">
                <TypingAnimation text="Hello, World!" speed={80} delayBetween={2000} loop={true} />
            </p>
            {/* Main greeting */}
            <section className="w-full grid content-start justify-items-center text-center gap-5 mb-5">
                <h1 className="text-4xl uppercase lg:text-7xl font-bold bg-gradient-to-r from-neutral-400 via-white to-neutral-400 bg-clip-text text-transparent" style={{ textShadow: '0 0 13px rgba(255, 255, 255, 0.5)' }}>
                    {personal.firstName} {personal.lastName}
                </h1>

                <h4 className="text-2xl sm:text-3xl font-bold">
                    <TypingAnimation jobs={personal.jobs} speed={80} delayBetween={1500} loop={true} />
                </h4>
                {/* Tech stack indicators */}
                <div className="grid content-center justify-items-center gap-2 w-full">
                    <section className="flex flex-wrap w-full items-center justify-center gap-4">
                        {techStack.map((tech, index) => (
                            <ButtonSer key={index} name={tech.name} Icon={tech.icon} />
                        ))}
                    </section>
                    <nav className={`grid sm:flex max-w-3xl w-full py-2 gap-4 transition-all duration-1000 opacity-100 translate-y-0`} aria-label="Call to Action">
                        <CTAButton text="Explore Projects" />
                        <Link href="/Salah-Berredjem_resume.pdf" download className="flex h-12 w-full sm:w-max shrink-0 px-5 items-center justify-center active:px-8 gap-2 hover:translate-y-1  hover:opacity-[0.6] hover:border-white w-full bg-white/5 backdrop-blur-sm text-white font-semibold rounded-xl border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all bg-black/80 duration-300" aria-label="Download resume PDF" target="_blank" rel="noopener noreferrer">
                            <span className="whitespace-nowrap text-sm md:tex-md">Download CV</span>
                            <Download className="w-5 h-5" />
                        </Link>
                    </nav>
                </div>
            </section>


        </main>
    );
}