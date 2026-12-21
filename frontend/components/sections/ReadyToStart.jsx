"use client";
import { Link as ScrollLink } from "react-scroll";
import { memo } from "react";
import ActionButton from "../ui/ActionButton";

const ReadyToStart = memo(function ReadyToStart() {
    return (
        <section id="ready" className={`relative w-full overflow-hidden rounded-3xl bg-white text-black backdrop-blur-sm border border-white/40 p-8 md:p-12 transition-all duration-1000 opacity-100 scale-100`}>
            <main className="relative z-10 text-center space-y-2">
                <h3 className={`text-2xl md:text-4xl uppercase lg:text-4xl font-bold transition-all duration-700 opacity-100 translate-y-0`}>
                    Ready to start your project?
                </h3>

                <p className={`text-md  max-w-2xl mx-auto transition-all duration-700 delay-200 opacity-100 translate-y-0`}>
                    Join our satisfied clients and let's create something amazing.
                </p>

                <ScrollLink to="footer" smooth={true} duration={600} offset={-80} aria-label="Contact Us" tabIndex={0} className=" w-full h-full relative inline-flex group items-center justify-center cursor-pointer">
                    <ActionButton label="Contact Us" />
                </ScrollLink>

                <article className={`flex flex-wrap justify-center items-center text-black font-semibold gap-8 pt-5 transition-all duration-700 delay-600 opacity-100 translate-y-0`}>
                    <span className="text-sm flex items-center gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-emerald-600" />
                        Quick Response
                    </span>
                    <span className="text-sm flex items-center gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-emerald-600" style={{ animationDelay: '0.2s' }} />
                        Quality Assured
                    </span>
                    <span className="text-sm flex items-center gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-emerald-600" style={{ animationDelay: '0.4s' }} />
                        On-Time Delivery
                    </span>
                </article>
            </main>
        </section>
    )
})

ReadyToStart.displayName = "ReadyToStart";

export default ReadyToStart;