export default function Navbar() {
    return (
        <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-zinc-200">
            <div className="max-w-6xl mx-auto px-4 md:px-6 lg:px-8">
                <div className="flex justify-between h-20 items-center">

                    {/* Logo updated to use image */}
                    <div className="flex items-center gap-3 cursor-pointer">
                        <img
                            src="/logo.png"
                            alt="Parallel Press Logo"
                            className="h-8 w-auto object-contain"
                        />
                        <span className="text-xl md:text-2xl font-bold text-zinc-900 tracking-tight font-serif">
                            Parallel Press
                        </span>
                    </div>

                    <div className="flex gap-4 md:gap-8 items-center">
                        <a href="#" className="hidden sm:block text-zinc-900 text-xs md:text-sm font-semibold transition-colors">Feed</a>
                        <a
                            href="https://github.com/northxp/parallel-press"
                            target="_blank"
                            rel="noreferrer"
                            className="px-3 py-2 md:px-5 md:py-2.5 bg-zinc-900 text-white text-xs md:text-sm font-medium rounded-md hover:bg-zinc-800 transition-colors shadow-sm"
                        >
                            GitHub
                        </a>
                    </div>
                </div>
            </div>
        </nav>
    );
}