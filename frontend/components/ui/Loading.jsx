import Image from "next/image";

export default function Loading({ section, text }) {

  return (
    <section id={section} className="relative w-full h-screen bg-black p-4 grid content-center justify-items-center overflow-hidden" aria-label="Loading content">
      <article className="flex items-center justify-center text-white flex-nowrap gap-0">
        <Image width={150} height={150} src="/images/BWT.png" alt="logo loading" className='w-96 h-auto absolute opacity-5  object-cover' />
        <div className="flex items-center gap-2">
          {[0, 1, 2].map((i) => (
            <div key={i} className="w-1.5 h-1.5 rounded-full bg-white animate-circles transition-all duration-300" style={{ animationDelay: `${i * 0.2}s` }} />
          ))}
        </div>
      </article>
    </section>
  );
}