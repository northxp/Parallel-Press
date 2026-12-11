export default function ArticleCard({ article }) {
    // Color coding based on bias (Optimized for both Light & Dark modes)
    const biasStyles = {
        "Left": "bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-900/30 dark:text-blue-300 dark:border-blue-800",
        "Left-Center": "bg-sky-50 text-sky-700 border-sky-200 dark:bg-sky-900/30 dark:text-sky-300 dark:border-sky-800",
        "Center": "bg-zinc-100 text-zinc-700 border-zinc-300 dark:bg-zinc-800 dark:text-zinc-300 dark:border-zinc-700",
        "Right-Center": "bg-orange-50 text-orange-700 border-orange-200 dark:bg-orange-900/30 dark:text-orange-300 dark:border-orange-800",
        "Right": "bg-red-50 text-red-700 border-red-200 dark:bg-red-900/30 dark:text-red-300 dark:border-red-800",
    };

    const currentBiasStyle = biasStyles[article.bias] || biasStyles["Center"];

    return (
        <div className="flex flex-col h-full bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-lg p-6 hover:shadow-md transition-all">

            {/* Header: Outlet Name & Bias Badge */}
            <div className="flex justify-between items-center mb-4">
                <span className="font-semibold text-zinc-900 dark:text-zinc-100 tracking-wide text-sm uppercase transition-colors">
                    {article.outletName}
                </span>
                <span className={`text-xs font-medium px-2.5 py-1 rounded-full border ${currentBiasStyle} transition-colors`}>
                    {article.bias}
                </span>
            </div>

            {/* Headline */}
            <h4 className="text-lg font-bold text-zinc-900 dark:text-zinc-100 leading-snug mb-1 transition-colors">
                {article.headline}
            </h4>

            {/* Published Time */}
            <p className="text-xs text-zinc-400 dark:text-zinc-500 mb-4 font-medium transition-colors">
                {article.published}
            </p>

            {/* Framing Analysis Box */}
            <div className="bg-zinc-50 dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-md p-4 mb-6 flex-grow transition-colors">
                <span className="text-xs font-semibold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider block mb-2 transition-colors">
                    Framing Analysis
                </span>
                <p className="text-zinc-600 dark:text-zinc-400 text-sm leading-relaxed transition-colors">
                    {article.analysis}
                </p>
            </div>

            {/* Read Full Article Link */}
            <a
                href={article.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-semibold text-blue-700 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 hover:underline mt-auto inline-flex items-center transition-colors"
            >
                Read full article
                <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
                </svg>
            </a>

        </div>
    );
}