import { useState } from 'react';
import ArticleCard from './ArticleCard';

export default function ClusterCard({ cluster }) {
    const [showAll, setShowAll] = useState(false);

    const displayedArticles = showAll ? cluster.articles : cluster.articles.slice(0, 2);
    const hasMoreArticles = cluster.articles.length > 2;

    return (
        <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl overflow-hidden mb-12 shadow-sm transition-colors duration-300">

            {/* Header Section */}
            <div className="p-8 border-b border-zinc-200 dark:border-zinc-800 transition-colors">
                <h2 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100 mb-3 transition-colors">
                    {cluster.topic}
                </h2>
                <div className="flex items-start gap-3">
                    <div className="mt-1 flex-shrink-0">
                        <svg className="w-5 h-5 text-blue-600 dark:text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                    </div>
                    <div>
                        <span className="text-sm font-semibold text-zinc-700 dark:text-zinc-300 uppercase tracking-wider block mb-1 transition-colors">The Neutral Summary</span>
                        <p className="text-zinc-600 dark:text-zinc-400 text-sm leading-relaxed transition-colors">{cluster.neutralSummary}</p>
                    </div>
                </div>
            </div>

            {/* Bias Alert */}
            {cluster.blindspot && (
                <div className="bg-amber-50 dark:bg-amber-950/30 border-b border-amber-100 dark:border-amber-900/50 px-8 py-3 flex items-start gap-3 transition-colors">
                    <span className="text-amber-600 dark:text-amber-500 mt-0.5">⚠️</span>
                    <p className="text-sm text-amber-800 dark:text-amber-200">
                        <strong className="font-semibold">Media Bias Detected:</strong> {cluster.blindspot}
                    </p>
                </div>
            )}

            {/* Side-by-Side Comparison */}
            <div className="p-8">
                <div className="grid md:grid-cols-2 gap-6 bg-zinc-50/50 dark:bg-zinc-950/30 rounded-xl transition-colors">
                    {displayedArticles.map((article) => (
                        <ArticleCard key={article.id} article={article} />
                    ))}
                </div>

                {/* Show More Button */}
                {hasMoreArticles && (
                    <div className="mt-8 text-center border-t border-zinc-200 dark:border-zinc-800 pt-6 transition-colors">
                        <button
                            onClick={() => setShowAll(!showAll)}
                            className="px-6 py-2.5 bg-white dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-700 text-zinc-700 dark:text-zinc-300 font-medium text-sm rounded-lg hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-colors shadow-sm inline-flex items-center gap-2"
                        >
                            {showAll ? (
                                <>Show Less <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 15l7-7 7 7"></path></svg></>
                            ) : (
                                <>Show {cluster.articles.length - 2} More Outlets <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg></>
                            )}
                        </button>
                    </div>
                )}
            </div>

        </div>
    );
}