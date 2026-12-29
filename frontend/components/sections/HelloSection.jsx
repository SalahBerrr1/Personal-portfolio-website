"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Link as ScrollLink } from "react-scroll";
import { ArrowRight, ArrowUpRight, FileText, Github, Gitlab, Linkedin } from "lucide-react";
import { profile } from "@/data/profile";
import { resumePreview } from "@/data/resume";

function ResumePaperFallback() {
    return (
        <div className="w-full h-full bg-white text-neutral-900 p-5 sm:p-6 flex flex-col justify-between text-left select-none">
            {/* Header */}
            <div className="space-y-1 border-b border-neutral-200 pb-3">
                <p className="text-[13px] sm:text-[15px] font-bold tracking-tight text-black leading-tight">
                    {profile.name}
                </p>
                <p className="text-[10px] sm:text-[11px] font-semibold text-neutral-600">
                    {profile.title}
                </p>
                <p className="text-[8px] sm:text-[9px] text-neutral-500 truncate">
                    {resumePreview.email} · {resumePreview.location}
                </p>
            </div>

            {/* Summary */}
            <div className="space-y-1 py-2 border-b border-neutral-200">
                <p className="text-[8px] font-bold uppercase tracking-widest text-neutral-400">
                    Profile
                </p>
                <p className="text-[8.5px] sm:text-[9.5px] leading-relaxed text-neutral-700">
                    {resumePreview.summary}
                </p>
            </div>

            {/* Selected Work */}
            <div className="space-y-1.5 py-2 border-b border-neutral-200">
                <p className="text-[8px] font-bold uppercase tracking-widest text-neutral-400">
                    Selected Work
                </p>
                <ul className="space-y-1.5">
                    {resumePreview.highlights.map((item) => (
                        <li key={item.title} className="leading-tight">
                            <p className="text-[9px] sm:text-[10px] font-semibold text-neutral-900">
                                {item.title}
                            </p>
                            <p className="text-[8px] text-neutral-500">{item.meta}</p>
                        </li>
                    ))}
                </ul>
            </div>

            {/* Skills & Education */}
            <div className="space-y-2 pt-2">
                <div className="flex flex-wrap gap-1">
                    {resumePreview.skills.map((skill) => (
                        <span
                            key={skill}
                            className="px-1.5 py-0.5 rounded bg-neutral-100 text-[7.5px] sm:text-[8px] font-medium text-neutral-700"
                        >
                            {skill}
                        </span>
                    ))}
                </div>
                <p className="text-[8px] text-neutral-500 leading-snug">
                    {resumePreview.education}
                </p>
            </div>
        </div>
    );
}

export default function Hello() {
    const [resumeImgError, setResumeImgError] = useState(false);
    const showResumeImage = Boolean(profile.images.resumePage1) && !resumeImgError;

    return (
        <section
            id="hello"
            className="relative w-full min-h-screen overflow-x-clip px-5 sm:px-6 pt-28 pb-0 flex flex-col items-center justify-center gap-10"
            aria-label="Hero Introduction"
        >
            <div className="relative z-10 w-full grid grid-cols-1 xl:grid-cols-12 gap-10 lg:gap-12 items-center">
                {/* LEFT COLUMN */}
                <div className="xl:col-span-7 min-w-0 flex flex-col gap-6 text-left">
                    {/* Small tilted profile photo + 2-line title, name & Founder description */}
                    <div className="grid grid-cols-[auto_1fr] items-center lg:items-start gap-x-4 sm:gap-x-6 gap-y-4">
                        <div className="col-start-1 row-start-1 lg:row-span-2 lg:self-center shrink-0 p-1.5 group rounded-2xl bg-neutral-900/95 border border-white/20 shadow-[0_16px_40px_rgba(0,0,0,0.85)] -rotate-3 hover:rotate-0 transition-transform duration-300 motion-reduce:rotate-0 motion-reduce:transition-none">
                            <div className="relative h-32 w-32 sm:h-48 sm:w-48 rounded-xl overflow-hidden bg-black">
                                <Image src={profile.images.photo} alt={profile.name} fill sizes="(max-width: 640px) 80px, (max-width: 1024px) 112px, 192px" priority className="object-cover group-hover:scale-[1.2] transition-all duration-300" />
                            </div>
                        </div>

                        <div className="col-start-2 row-start-1 min-w-0 space-y-2 sm:space-y-3">
                            <h1 className="text-[clamp(1.15rem,4.8vw,1.8rem)] sm:text-[clamp(1.75rem,3.6vw,2.9rem)] lg:text-[clamp(2rem,3.2vw,3.5rem)] tracking-tight font-bold leading-[1.08] text-white">
                                <span className="block lg:whitespace-nowrap">{profile.title1}</span>
                                <span className="block lg:whitespace-nowrap">{profile.title2}</span>
                            </h1>
                            {/* Name */}
                            <p className="text-xs sm:text-base lg:text-2xl font-bold bg-neutral-600 py-1 px-2 w-fit max-w-full tracking-tight text-white break-words leading-snug">
                                {profile.name}
                            </p>
                        </div>

                        <div className="col-span-2 lg:col-span-1 lg:col-start-2 lg:row-start-2 flex flex-wrap items-center text-neutral-200 justify-start w-full max-w-2xl">
                            <p className="text-xs sm:text-base font-normal leading-[1.7]">
                                Founder of
                                <Link href={profile.links.dashLive} target="_blank" rel="noopener noreferrer" className="group inline-flex ml-2 font-bold text-white items-center justify-center underline"
                                > DASH_
                                    <ArrowUpRight size={15} strokeWidth={2.25} className="transition-transform duration-200 -translate-x-0.5 translate-y-0.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0 motion-reduce:group-hover:translate-y-0" aria-hidden="true" />
                                </Link>,
                                an AI reporting SaaS analytics Dashboard for marketing agencies. <strong>| </strong>
                                Final year as data science engineer at
                                <Link href={profile.links.university} target="_blank" rel="noopener noreferrer" className="group inline-flex ml-2 font-bold text-white items-center justify-center underline"
                                > UBMA
                                    <ArrowUpRight size={15} strokeWidth={2.25} className="transition-transform duration-200 -translate-x-0.5 translate-y-0.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0 motion-reduce:group-hover:translate-y-0" aria-hidden="true" />
                                </Link>.
                            </p>
                        </div>
                    </div>

                    {/* Tagline */}
                    <p className="text-xs sm:text-sm lg:text-base font-normal text-neutral-400 leading-[1.7]">
                        {profile.tagline}
                    </p>

                    {/* Buttons: View Projects (primary), View CV (outlined), Social Icons */}
                    <nav className="flex flex-wrap items-center gap-3 pt-2" aria-label="Primary Hero Actions">
                        <ScrollLink
                            to="project"
                            smooth={true}
                            duration={600}
                            offset={-84}
                            tabIndex={0}
                            className="group inline-flex items-center justify-center gap-2 h-12 px-5 rounded-xl bg-white text-black hover:bg-neutral-200 font-bold uppercase tracking-[0.1em] text-xs sm:text-sm cursor-pointer transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 motion-reduce:transition-none motion-reduce:hover:translate-y-0 shadow-[0_0_24px_rgba(255,255,255,0.14)]"
                        >
                            <span>View Projects</span>
                            <ArrowRight size={16} strokeWidth={2.25} className="transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0" aria-hidden="true" />
                        </ScrollLink>

                        <Link
                            href={profile.links.resumePdf}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group inline-flex items-center justify-center gap-2 h-12 px-5 rounded-xl bg-white/[0.03] hover:bg-white/[0.1] backdrop-blur-md text-white font-bold uppercase tracking-[0.1em] text-xs sm:text-sm border border-white/25 hover:border-white/55 transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
                        >
                            <FileText size={16} aria-hidden="true" />
                            <span>{profile.heroCtas.viewCvLabel}</span>
                            <ArrowUpRight size={15} className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0 motion-reduce:group-hover:translate-y-0" aria-hidden="true" />
                        </Link>

                        {(profile.links.linkedin || profile.links.github || profile.links.gitlab) && (
                            <span aria-hidden="true" className="hidden sm:block w-px h-6 bg-white/15 mx-0.5" />
                        )}

                        {profile.links.linkedin && (
                            <Link
                                href={profile.links.linkedin}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="LinkedIn"
                                title="LinkedIn"
                                className="inline-flex items-center justify-center h-12 w-12 rounded-xl bg-white/[0.03] hover:bg-white/[0.12] backdrop-blur-md text-white border border-white/25 hover:border-white/55 transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
                            >
                                <Linkedin size={18} aria-hidden="true" />
                            </Link>
                        )}

                        {profile.links.github && (
                            <Link
                                href={profile.links.github}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="GitHub"
                                title="GitHub"
                                className="inline-flex items-center justify-center h-12 w-12 rounded-xl bg-white/[0.03] hover:bg-white/[0.12] backdrop-blur-md text-white border border-white/25 hover:border-white/55 transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
                            >
                                <Github size={18} aria-hidden="true" />
                            </Link>
                        )}

                        {profile.links.gitlab && (
                            <Link
                                href={profile.links.gitlab}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="GitLab"
                                title="GitLab"
                                className="inline-flex items-center justify-center h-12 w-12 rounded-xl bg-white/[0.03] hover:bg-white/[0.12] backdrop-blur-md text-white border border-white/25 hover:border-white/55 transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
                            >
                                <Gitlab size={18} aria-hidden="true" />
                            </Link>
                        )}
                    </nav>
                </div>

                {/* RIGHT COLUMN: Tilted Resume Paper + Tape + Overlapping OSCAR Phone */}
                <div className="xl:col-span-5 min-w-0 w-full overflow-visible flex items-center justify-center xl:justify-end">
                    <div className="relative overflow-visible w-full max-w-[400px] sm:max-w-[500px] pt-5 pb-10 px-4 sm:px-6">
                        {/* Clickable Resume Paper Stack */}
                        <Link href={profile.links.resumePdf} target="_blank" rel="noopener noreferrer" aria-label="Open Resume PDF in a new tab" className="group relative block w-full cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white rounded-sm">
                            {/* Translucent Tape on Top */}
                            <div aria-hidden="true" className="absolute -top-3.5 left-1/2 -translate-x-1/2 z-20 w-24 h-7 -rotate-2 bg-white/35 backdrop-blur-sm border-x border-white/30 shadow-sm pointer-events-none transition-transform duration-300 group-hover:rotate-0 group-hover:-translate-y-2 motion-reduce:transition-none motion-reduce:rotate-0 motion-reduce:group-hover:translate-y-0" />

                            {/* Second Sheet Behind */}
                            <div aria-hidden="true" className="absolute inset-0 rounded-[4px] bg-neutral-200/85 border border-black/10 shadow-xl -rotate-[3.5deg] translate-x-2 translate-y-2 transition-transform duration-300 ease-out group-hover:-rotate-[2deg] group-hover:translate-x-2.5 group-hover:translate-y-1 motion-reduce:transition-none motion-reduce:rotate-0 motion-reduce:translate-x-1.5 motion-reduce:translate-y-1.5" />

                            {/* Main White Resume Paper */}
                            <div className="relative w-full aspect-[1/1.414] rounded-[4px] bg-white border border-black/10 shadow-[0_24px_60px_rgba(0,0,0,0.85)] overflow-hidden rotate-[2.5deg] transition-all duration-300 ease-out group-hover:rotate-0 group-hover:-translate-y-2.5 motion-reduce:transition-none motion-reduce:rotate-0 motion-reduce:group-hover:translate-y-0">
                                {showResumeImage ? (
                                    <Image src={profile.images.resumePage1} alt={`${profile.name} resume page 1`} fill sizes="(max-width: 640px) 280px, 340px" priority onError={() => setResumeImgError(true)} className="object-cover object-top" />
                                ) : (
                                    <ResumePaperFallback />
                                )}

                                {/* Subtle hover cue */}
                                <div className="absolute bottom-3 right-3 px-2.5 py-1 rounded-md bg-black/80 text-white text-[11px] font-medium inline-flex items-center gap-1 opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200 motion-reduce:transition-none">
                                    <span>Open PDF</span>
                                    <ArrowUpRight size={12} aria-hidden="true" />
                                </div>
                            </div>
                        </Link>

                        {/* Overlapping Tilted Phone (Bottom-Left) with OSCAR App Screenshot */}
                        {profile.images.appScreenshot && (
                            <Link href={profile.links.oscarLive || profile.links.resumePdf} target="_blank" rel="noopener noreferrer" aria-label="Preview app live app" className="group/phone absolute bottom-0 left-0 z-30 block w-[150px] sm:w-[200px] aspect-[9/19] -rotate-[7deg] hover:-rotate-[3deg] hover:-translate-y-1.5 transition-all duration-300 ease-out motion-reduce:transition-none motion-reduce:rotate-0 motion-reduce:hover:translate-y-0 focus:outline-none focus-visible:ring-2 overflow-visible focus-visible:ring-white rounded-[26px]">
                                <div className="relative w-full h-full rounded-[26px] p-[6px] bg-neutral-950 border-2 border-neutral-700/90 shadow-[0_24px_50px_rgba(0,0,0,0.92)]">
                                    {/* Dynamic Island / Top Notch */}
                                    <div aria-hidden="true" className="absolute top-2.5 left-1/2 -translate-x-1/2 z-20 w-10 h-2.5 rounded-full bg-black border border-white/10" />

                                    {/* Phone Screen */}
                                    <div className="relative w-full h-full rounded-[20px] overflow-hidden bg-black">
                                        <Image src={profile.images.appScreenshot} alt="app screenshot" fill sizes="160px" className="object-cover object-top transition-transform duration-500 group-hover/phone:scale-105 motion-reduce:transition-none motion-reduce:group-hover/phone:scale-100" />
                                        <div className="absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-black/85 via-black/40 to-transparent flex items-end justify-between px-2.5 pb-2">
                                            <span className="text-[10px] font-semibold tracking-wide text-white">
                                                Salah B.
                                            </span>
                                            <ArrowUpRight size={11} className="text-white/80" aria-hidden="true" />
                                        </div>
                                    </div>
                                </div>
                            </Link>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
}
