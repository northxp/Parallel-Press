export default function Footer() {
    return (
        <footer className="bg-white border-t border-zinc-200 py-8 mt-12">
            <div className="max-w-6xl mx-auto px-6 text-center">

                {/* Logo updated to use image */}
                <div className="flex justify-center items-center gap-2 mb-3">
                    <img
                        src="/logo.png"
                        alt="Parallel Press Logo"
                        className="h-5 w-auto object-contain"
                    />
                    <span className="text-md font-bold text-zinc-900 font-serif">Parallel Press</span>
                </div>

                <p className="text-zinc-500 text-sm font-medium">Made by an Indian, for Indians.</p>
            </div>
        </footer>
    );
}