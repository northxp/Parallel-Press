import { useState, useEffect } from 'react';

export default function Navbar() {
    const [darkMode, setDarkMode] = useState(false);

    useEffect(() => {
        if (darkMode) {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
    }, [darkMode]);

    return (
        <nav className="sticky top-0 z-50 bg-white/90 dark:bg-zinc-950/90 backdrop-blur-md border-b border-zinc-200 dark:border-zinc-800 transition-colors duration-300">
            <div className="max-w-6xl mx-auto px-4 md:px-6 lg:px-8">
                <div className="flex justify-between h-20 items-center">

                    <div className="flex items-center gap-3 cursor-pointer">
                        <img
                            src="/logo.png"
                            alt="Logo"
                            className="h-8 w-auto object-contain dark:bg-white dark:p-1 dark:rounded-full transition-all"
                        />
                        <span className="text-xl md:text-2xl font-bold text-zinc-900 dark:text-zinc-100 tracking-tight font-serif transition-colors">
                            Parallel Press
                        </span>
                    </div>

                    <div className="flex gap-4 md:gap-6 items-center">
                        <button
                            onClick={() => setDarkMode(!darkMode)}
                            className="p-2 rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-800 dark:text-zinc-200 transition-colors"
                            aria-label="Toggle Dark Mode"
                        >
                            {darkMode ? (
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"></path></svg>
                            ) : (
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"></path></svg>
                            )}
                        </button>
                        <a
                            href="https://github.com/northxp/parallel-press"
                            target="_blank"
                            rel="noreferrer"
                            className="px-3 py-2 md:px-5 md:py-2.5 bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 text-xs md:text-sm font-medium rounded-md hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-colors shadow-sm"
                        >
                            GitHub
                        </a>
                    </div>
                </div>
            </div>
        </nav>
    );
}