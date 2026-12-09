export default function ArticleCard({ article }) {
    const biasStyles = {
        "Left": "bg-blue-50 text-blue-700 border-blue-200",
        "Left-Center": "bg-sky-50 text-sky-700 border-sky-200",
        "Center": "bg-zinc-100 text-zinc-700 border-zinc-300",
        "Right-Center": "bg-orange-50 text-orange-700 border-orange-200",
        "Right": "bg-red-50 text-red-700 border-red-200",
    };

    const currentBiasStyle = biasStyles[article.bias] || biasStyles["Center"];

    return (
        <div className="flex flex-col h-full bg-white border border-zinc-200 rounded-lg p-6 hover:shadow-md transition-shadow">
            <div className="flex justify-between items-center mb-4">
                <span className="font-semibold text-zinc-900 tracking-wide text-sm uppercase">
                    {article.outletName}
                </span>
                <span className={`text-xs font-medium px-2.5 py-1 rounded-full border ${currentBiasStyle}`}>
                    {article.bias}
                </span>
            </div>

            <h4 className="text-lg font-bold text-zinc-900 font-serif leading-snug mb-3">
                {article.headline}
            </h4>

            <div className="bg-zinc-50 border border-zinc-100 rounded-md p-4 mb-6 flex-grow">
                <span className="text-xs font-semibold text-zinc-500 uppercase tracking-wider block mb-2">Framing Analysis</span>
                <p className="text-zinc-600 text-sm leading-relaxed">
                    {article.analysis}
                </p>
            </div>

            <a
                href={article.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-semibold text-blue-700 hover:text-blue-800 hover:underline mt-auto inline-flex items-center"
            >
                Read full article
                <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
            </a>
        </div>
    );
}