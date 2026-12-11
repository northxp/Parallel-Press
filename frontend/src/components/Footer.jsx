export default function Footer() {
    return (
        <footer className="bg-white dark:bg-zinc-950 border-t border-zinc-200 dark:border-zinc-800 py-12 mt-12 transition-colors duration-300">
            <div className="max-w-4xl mx-auto px-6 text-center">

                <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed mb-8 max-w-2xl mx-auto transition-colors">
                    I built Parallel Press to make media consumption more transparent. It uses AI to aggregate top Indian news outlets, cluster their coverage of the same events, and highlight the framing biases and blindspots in their reporting.
                </p>

                <div className="flex justify-center items-center gap-2 mb-3 opacity-60">
                    <img src="/logo.png" alt="Logo" className="h-4 w-auto dark:bg-white dark:p-0.5 dark:rounded-full transition-all" />
                    <span className="text-sm font-bold text-zinc-900 dark:text-zinc-100 transition-colors">Parallel Press</span>
                </div>
                <p className="text-zinc-400 dark:text-zinc-600 text-xs uppercase tracking-widest transition-colors">Made by an Indian, for Indians.</p>
            </div>
        </footer>
    );
}