export default function LoadingError({error}){
    return(
        <section id="hero" className="w-full min-h-screen py-12 md:py-16 lg:py-24 px-5 flex items-center justify-center">
            <div className="text-center w-full max-w-xl h-full bg-black/80 p-10 border-[1px] border-white shadow-[0_0_20px_rgba(255,255,255,0.1)] rounded-lg">
                <h2 className="text-2xl font-bold text-red-600">Error Loading Data</h2>
                <p className="text-gray-600 mt-2">{error}</p>
                <button 
                    onClick={() => window.location.reload()}
                    className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                >
                    Retry
                </button>
            </div>
        </section>
    )
}