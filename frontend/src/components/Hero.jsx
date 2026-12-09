export default function Hero() {
    return (
        <div className="relative bg-white border-b border-zinc-200 overflow-hidden">
            {/* Subtle background pattern for premium feel */}
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-[0.03]"></div>

            <div className="relative max-w-5xl mx-auto px-6 lg:px-8 py-28 text-center">

                {/* Badge */}
                <div className="inline-flex items-center px-4 py-1.5 rounded-full border border-zinc-200 bg-zinc-50 text-zinc-600 text-xs font-semibold tracking-widest uppercase mb-8 shadow-sm">
                    <span className="flex h-2 w-2 rounded-full bg-blue-600 mr-2 animate-pulse"></span>
                    Analyzing 10 Major Indian Outlets
                </div>

                {/* Main Headline */}
                <h1 className="text-5xl md:text-7xl font-bold text-zinc-900 tracking-tight mb-8 font-serif leading-[1.15]">
                    One Story. <br className="hidden md:block" />
                    <span className="text-blue-700 italic">Ten Perspectives.</span>
                </h1>

                {/* Subheadline */}
                <p className="mt-4 text-lg md:text-xl text-zinc-500 max-w-2xl mx-auto mb-12 font-light leading-relaxed">
                    Parallel Press uses AI to compare how different news outlets frame the same event.
                    Spot the bias, uncover blindspots, and read beyond the echo chamber.
                </p>

                {/* Call to Action */}
                <div className="flex flex-col sm:flex-row justify-center gap-4">
                    <button className="px-8 py-3.5 bg-blue-700 text-white font-medium rounded-lg shadow-sm hover:bg-blue-800 hover:shadow-md transition-all duration-200">
                        Explore Today's News
                    </button>
                    <button className="px-8 py-3.5 bg-white text-zinc-700 font-medium rounded-lg border border-zinc-300 hover:bg-zinc-50 transition-all duration-200">
                        How it Works
                    </button>
                </div>
            </div>
        </div>
    );
}