import { ArrowUpDown, Loader2, Search } from "lucide-react"

export function Separator() {
    return (
        <div className="w-full">
            <div className='w-full h-px z-60 bg-gradient-to-r from-transparent via-white to-transparent' />
        </div>
    )
}
export function VerSeparator() {
    return (
        <div className="h-full">
            <div className='w-px h-full z-60 bg-gradient-to-b from-transparent via-accent to-transparent' />
        </div>
    )
}

export function ThreeDotsLoading() {
    return (
        <div className="flex items-center gap-2">
            {[0, 1, 2].map((i) => (
                <div key={i} className="w-[3px] h-[3px] rounded-full bg-white animate-circles transition-all duration-300" style={{ animationDelay: `${i * 0.2}s` }} />
            ))}
        </div>
    )
}

export function SpinnerLoading() {
    return (
        <div className="flex items-center justify-center h-48">
            <Loader2 className="w-10 h-10 text-white animate-spin" strokeWidth={0.5} />
        </div>
    )
}
