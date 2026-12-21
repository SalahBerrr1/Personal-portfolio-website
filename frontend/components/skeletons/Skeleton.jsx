import { ArrowUpRight, Calendar, GraduationCap, Heart, Menu } from "lucide-react";
import { memo } from "react";
import { Separator, SpinnerLoading, ThreeDotsLoading } from "../ui/UsedUis";
import ActionButton from "../ui/ActionButton";

const NavbarSkeleton = memo(function NavbarSkeleton({ isScrolled }) {
    return (
        <nav className={`fixed top-0 left-0 p-4 w-full z-50 transition-all duration-700 opacity-100 grid content-center justify-items-center `}>
            <div className={`flex items-center justify-between h-20 w-full max-w-6xl px-6 rounded-2xl bg-black/70 backdrop-blur-md shadow-[0_0_5px_rgba(255,255,255,0.3)] border-[1px] border-white/50  transition-all duration-300  ${isScrolled ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-10'}`}>
                {/* Logo + Name*/}
                <article className="flex-shrink-0 flex items-center justify-start gap-3">
                    <div className="relative h-12 w-auto aspect-square rounded-lg skeleton-shimmer grid content-center justify-items-center" >
                        <ThreeDotsLoading />
                    </div>
                    <div className="grid content-center justify-items-center gap-1">
                        {[1, 2].map((item) => (
                            <div key={item} className="h-5 w-20 rounded-md skeleton-shimmer " />
                        ))}
                    </div>
                </article>
                <section className="flex items-center gap-2 flex-shrink-0">
                    {[1, 2].map((item) => {
                        return <div key={item} className="w-6 h-4 rounded-md skeleton-shimmer " />
                    })}

                    {/* Mobile Menu Button */}
                    <div className="lg:hidden flex items-center gap-3">
                        {/* Hamburger Menu */}
                        <div className={`p-2 active:scale-90 transition-all duration-200 text-white hover:bg-white/10 rounded-lg `} aria-label="Toggle mobile menu" >
                            {<Menu size={16} strokeWidth={3} />}
                        </div>
                    </div>
                </section>
            </div>
        </nav>
    )
})
NavbarSkeleton.displayName = "NavbarSkeleton";
const ContentCard = memo(function ContentCard({ label }) {

    return (
        <div className="border-l-2 border-white pl-3">
            <p className="text-white text-md mb-1 uppercase font-bold">{label}</p>
            <div className="h-5 w-32 rounded-md skeleton-shimmer " />
        </div>
    );
});
ContentCard.displayName = "ContentCard";
const FooterSkeleton = memo(function FooterSkeleton() {
    return (
        <footer className="w-full grid content-center justify-items-center relative overflow-hidden bg-black/50 backdrop-blur-md border-t border-t-white pt-16 mt-10 pb-8">
            <div className="relative z-10 max-w-7xl w-full px-10 sm:px-6 lg:px-8">
                {/* Main Footer Content */}
                <div className="grid lg:grid-cols-2 gap-12 mb-16">
                    {/* Left Column: Brand & Social */}
                    <div className="space-y-4">
                        {/* Brand Section */}
                        <div className="flex items-center gap-4">
                            <div className="relative w-12 h-12 grid content-center justify-items-center shrink-0 rounded-md overflow-hidden border-[1px] border-white/40 shadow-lg shadow-emerald-900/30 skeleton-shimmer " >
                                <ThreeDotsLoading />
                            </div>
                            <h2 className="text-2xl sm:text-3xl uppercase font-bold text-white">
                                Salah Eddine Berredjem
                            </h2>
                        </div>

                        {/* Social Links */}
                        <div className="flex flex-wrap gap-3">
                            {[1, 2, 3].map((item) => (
                                <div key={item} className="h-7 w-7 rounded-md skeleton-shimmer " />
                            ))}
                        </div>
                    </div>

                    {/* Right Column: Contact & Info */}
                    <div className="space-y-8">
                        {/* Contact Info */}
                        <div className="space-y-4">
                            <ContentCard label='Email' />
                            <ContentCard label='Location' />
                        </div>

                        {/* Availability Status */}
                        <ContentCard label='Availability' />
                    </div>
                </div>

                {/* Divider */}
                <Separator />
                {/* Footer Bottom */}
                <section className="border-t max-w-6xl py-8 w-full border-neutral-900 grid content-center justify-items-center gap-2">
                    <div className="grid content-center justify-items-center gap-1">
                        <div className="w-32 h-7 skeleton-shimmer rounded-md" />
                        <p className="text-white/80 text-sm flex items-center justify-center flex-wrap gap-1">
                            Developed with <Heart size={10} className="text-red-500 inline-block" /> by
                            <a href="https://www.linkedin.com/in/salah-eddine-berredjem-2a3953361/" target="_blank" rel="noopener noreferrer" className="hover:opacity-70 text-white flex items-center justify-center font-bold p-1 underline group  transition-all duration-200 active:scale-90">
                                <span className=" font-bold uppercase">Berredjem Salah Eddine</span>
                                <ArrowUpRight size={14} className="inline-block group-hover:-translate-x-2 group-hover:translate-y-2 group-active:-translate-y-5  group-active:translate-x-5 transition-all duration-200" />
                            </a>
                        </p>
                    </div>
                </section>
            </div>


        </footer>
    )
})
FooterSkeleton.displayName = "FooterSkeleton";

const HelloSkeleton = memo(function HelloSkeleton({ techStack }) {
    return (
        <main className="w-full px-5 grid content-center justify-items-center gap-5 pt-10">
            <p className="text-[30px] ">
                Hello World !
            </p>
            {/* Main greeting */}
            <section className="w-full grid content-start justify-items-center text-center gap-5 mb-5">
                <h1 className="text-4xl uppercase lg:text-7xl font-bold bg-gradient-to-r from-emerald-950 via-emerald-400 to-emerald-950 bg-clip-text text-transparent" style={{ textShadow: '0 0 10px rgba(16, 185, 129, 0.5)' }}>
                    Salah Eddine Berredjem
                </h1>

                <h4 className="text-2xl sm:text-3xl font-bold">
                    Software Engineer
                </h4>
            </section>

            {/* Tech stack indicators */}
            <section className="flex flex-wrap w-full items-start justify-center gap-4">
                {techStack.map((tech, index) => (
                    <article key={index} className="flex items-center gap-2 px-4 py-2 bg-black rounded-lg border border-white/20">
                        <tech.icon className="w-4 h-4 text-white-400" />
                        <span className="text-sm text-white">{tech.name}</span>
                    </article>
                ))}
            </section>
        </main>
    )
})
HelloSkeleton.displayName = "HelloSkeleton";

const AboutSkeleton = memo(function AboutSkeleton() {
    return (
        <section className="relative w-full px-6 grid content-center py-10 justify-items-center gap-7" aria-label="About Me Section">

            {/* Tools & Technologies */}
            <section className="overflow-hidden max-w-4xl rounded-lg whitespace-nowrap w-full py-3 border-[1px] border-white" aria-label="List of tools" role="list">
                <article className='inline-flex gap-4 animate-scroll-reverse1 ' >
                    {/* First set of tools */}
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((i) => (
                        <div key={i} role="img" className='rounded-lg w-[50px] h-[50px] border-[1px] border-white skeleton-shimmer flex items-center justify-center p-1 flex-shrink-0'>
                            <ThreeDotsLoading />
                        </div>
                    ))}
                </article>
            </section>


            {/* Services */}
            <div className="flex flex-wrap gap-3 w-full justify-center">
                {[1, 2].map((i) => (
                    <div key={i} className='flex w-20 h-10 items-center gap-3 p-3 rounded-md skeleton-shimmer' role="listitem" />
                ))}
            </div>

            {/* Stats */}
            <footer className='grid-cols-3 grid gap-3 w-full'>
                {[1, 2, 3].map((index) => {
                    return (
                        <article key={index} className='relative group h-20 w-full flex flex-col items-center justify-center rounded-lg transition-all duration-700 ease-out skeleton-shimmer' />
                    );
                })}
            </footer>
        </section>
    )
})
AboutSkeleton.displayName = "AboutSkeleton";

const ExperienceSkeleton = memo(function ExperienceSkeleton() {
    return (
        <section className="relative w-full py-5 px-6 grid content-center gap-5" aria-label="Work Experience and Education Timeline">
            {/* Header with reduced bottom margin */}
            <header className=" w-full grid content-start justify-items-center ">
                <article className="space-y-4 w-full  text-start">
                    <p className="text-gray-400 text-lg lg:text-xl font-medium">What I have accomplished</p>
                    <h2 className="text-4xl lg:text-5xl xl:text-6xl font-bold bg-gradient-to-r from-white via-blue-100 to-cyan-100 bg-clip-text text-transparent">My Journey</h2>
                </article>
            </header>

            {/* Timeline container - reduced spacing */}
            <div className="relative w-full space-y-10 lg:space-y-0" role="list">
                <article className={`relative group w-full transition-all duration-700 ease-out`} role="listitem">
                    {/* Timeline Line - Emerald gradient */}
                    <div className="absolute hidden lg:block left-6 lg:left-1/2 top-0 bottom-0 w-0.5 bg-white lg:-translate-x-1/2" />

                    {/* Timeline Node */}
                    <div className="absolute hidden lg:block left-6 lg:left-1/2 top-8 lg:-translate-x-1/2 z-10">
                        <div className="relative">
                            {/* Main Node - Emerald colors */}
                            <div className={`relative w-10 h-10 bg-black rounded-full border-4 border-gray-900 flex items-center justify-center shadow-md shadow-white/30 transition-all duration-500 scale-100`}>
                                <GraduationCap className="w-4 h-4 text-white" aria-hidden="true" />
                            </div>
                        </div>
                    </div>

                    {/* Content Container - Full width with different alignments */}
                    <div className="w-full right-0">
                        {/* Content Card - Takes full width, but content width varies */}
                        <div className={`w-full lg:pl-10 xl:pl-16`}>
                            {/* Main Card Container - Controls left/right positioning on large screens */}
                            <div className={`w-full lg:w-[calc(50%-40px)]  transition-all duration-700 lg:ml-auto lg:mr-[40px]`}>
                                {/* Date Badge - Emerald theme */}
                                <div className={`mb-4 lg:text-left`}>
                                    <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-transparent backdrop-blur-sm rounded-full border border-white shadow-sm shadow-white/70">
                                        <Calendar strokeWidth={2.5} className="w-3 h-3 lg:w-4 lg:h-4 text-white" aria-hidden="true" />
                                        <div className="h-5 w-20 rounded-md skeleton-shimmer" />
                                    </div>
                                </div>

                                {/* Main Card - Full width of its container */}
                                <div className="relative group/card w-full">

                                    {/* Card Content - Emerald accents */}
                                    <div className="relative w-full border-[2px] border-white backdrop-blur-xl rounded-xl lg:rounded-2xl border-b-[8px] transition-all duration-300 border-b-white p-4 lg:p-6 lg:pb-20 pb-10 shadow-lg lg:shadow-2xl shadow-emerald-900/20">
                                        {/* Header */}
                                        <header className="mb-4 pb-4 border-b  border-white">

                                            <div className="skeleton-shimmer rounded-md h-8 w-2/3" />
                                            <div className="skeleton-shimmer rounded-md h-4 w-1/2 mt-2" />
                                        </header>

                                        {/* Description */}
                                        <div className="skeleton-shimmer rounded-md h-8 w-1/3" />


                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </article>
            </div>
        </section>
    )
})
ExperienceSkeleton.displayName = "ExperienceSkeleton";

const ProjectSkeleton = memo(function ProjectSkeleton() {
    return (
        <section id="project" className="relative w-full py-5 px-6 grid content-center gap-5" aria-label="Recent Projects Showcase">
            {/* Header */}
            <header className="space-y-4 w-full max-w-4xl pt-5 text-start">
                <p className="text-gray-400 text-lg lg:text-xl font-medium">What I have created</p>
                <h2 className="text-4xl lg:text-5xl xl:text-6xl font-bold text-white">My Recent Project</h2>
            </header>

            {/* Projects Grid */}
            <section className="py-5 grid md:flex md:flex-wrap items-center justify-center gap-5 px-0">
                {[1, 2,].map((index) => (
                    <article key={index}>
                        <div className={`w-[300px] h-[450px] group mx-auto relative bg-cover bg-center bg-transparent text-white flex flex-col rounded-2xl transition-all duration-700 ease-out opacity-100 translate-y-0 scale-100`}>
                            <div className="relative w-full bg-gradient-to-br h-full border-[1px] border-white/30 from-emerald-500/10 via-black/80 to-black/5 backdrop-blur-md rounded-2xl overflow-hidden transform group-hover:-translate-y-2 transition-all duration-300 hover:shadow-[0_0_20px_rgba(255,255,255,0.1)]">
                                {/* Cover Image - Cached */}
                                <div role="img" aria-label="project image" className={`w-full h-[50%] bg-black skeleton-shimmer grid content-center justify-items-center relative overflow-hidden transition-all duration-500 opacity-100`} >
                                    <ThreeDotsLoading />
                                </div>
                                <article className={`grid w-full h-[50%] content-between justify-items-start gap-2 px-5 py-3 text-white overflow-hidden transition-all duration-600 opacity-100`}>
                                    <div className="grid content-start justify-items-start gap-2">
                                        <div className='w-44 h-10 skeleton-shimmer rounded-md' />
                                        <div className='w-16 h-6 skeleton-shimmer rounded-md' />
                                        <div className='w-24 h-6 skeleton-shimmer rounded-md' />
                                    </div>

                                    <ActionButton label='View Project' />
                                </article>
                            </div>
                        </div>
                    </article>
                ))}
            </section>
        </section>
    )
})
ProjectSkeleton.displayName = "ProjectSkeleton";

const MEDIA_SKELETON_SPANS = [
    "col-span-2 row-span-2",
    "col-span-1 row-span-1",
    "col-span-1 row-span-2",
    "col-span-1 row-span-1",
    "col-span-2 row-span-1",
    "col-span-1 row-span-1",
];

const MediaSkeleton = memo(function MediaSkeleton() {
    return (
        <section id="media-gallery" className="relative w-full px-6 py-10 grid content-center gap-7" aria-label="Loading Media Gallery">
            <header className="w-full flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div className="space-y-3 text-start">
                    <div className="h-6 w-48 rounded-md skeleton-shimmer" />
                    <div className="h-12 w-40 rounded-md skeleton-shimmer" />
                </div>
                <div className="h-10 w-28 rounded-xl skeleton-shimmer" />
            </header>

            <div className="flex flex-wrap items-center justify-start md:justify-center gap-2 sm:gap-3 w-full">
                {[1, 2, 3, 4, 5, 6].map((i) => (
                    <div key={i} className="h-10 w-24 rounded-xl skeleton-shimmer border border-white/10" />
                ))}
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 auto-rows-[150px] sm:auto-rows-[190px] lg:auto-rows-[210px] gap-3 sm:gap-4 grid-flow-dense w-full">
                {MEDIA_SKELETON_SPANS.map((span, idx) => (
                    <div
                        key={idx}
                        className={`relative overflow-hidden rounded-xl border border-white/15 skeleton-shimmer grid content-center justify-items-center ${span}`}
                    >
                        <ThreeDotsLoading />
                    </div>
                ))}
            </div>
        </section>
    );
});
MediaSkeleton.displayName = "MediaSkeleton";

export { NavbarSkeleton, FooterSkeleton, HelloSkeleton, AboutSkeleton, ExperienceSkeleton, ProjectSkeleton, MediaSkeleton };