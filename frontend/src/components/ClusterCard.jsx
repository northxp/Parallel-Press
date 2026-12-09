import { useState } from 'react';
import ArticleCard from './ArticleCard';

export default function ClusterCard({ cluster }) {
    const [showAll, setShowAll] = useState(false);

    // Show only first 2 by default, unless showAll is true
    const displayedArticles = showAll ? cluster.articles : cluster.articles.slice(0, 2);
    const hasMoreArticles = cluster.articles.length > 2;

    return (
        <div className="bg-[#fafafa] border border-zinc-200 rounded-2xl overflow-hidden mb-12 shadow-sm">

            {/* Header Section */}
            <div className="bg-white p-8 border-b border-zinc-200">
                <h2 className="text-2xl font-bold text-zinc-900 font-serif mb-3">
                    {cluster.topic}
                </h2>
                <div className="flex items-start gap-3">
                    <div className="mt-1 flex-shrink-0">
                        <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                    </div>
                    <div>
                        <span className="text-sm font-semibold text-zinc-700 uppercase tracking-wider block mb-1">AI Neutral Summary</span>
                        <p className="text-zinc-600 text-sm leading-relaxed">{cluster.neutralSummary}</p>
                    </div>
                </div>
            </div>

            {/* Blindspot Alert */}
            {cluster.blindspot && (
                <div className="bg-amber-50 border-b border-amber-100 px-8 py-3 flex items-start gap-3">
                    <span className="text-amber-600 mt-0.5">⚠️</span>
                    <p className="text-sm text-amber-800">
                        <strong className="font-semibold">Blindspot Detected:</strong> {cluster.blindspot}
                    </p>
                </div>
            )}

            {/* Side-by-Side Comparison */}
            <div className="p-8">
                <div className="grid md:grid-cols-2 gap-6 bg-zinc-50/50">
                    {displayedArticles.map((article) => (
                        <ArticleCard key={article.id} article={article} />
                    ))}
                </div>

                {/* Show More Button */}
                {hasMoreArticles && (
                    <div className="mt-8 text-center border-t border-zinc-200 pt-6">
                        <button
                            onClick={() => setShowAll(!showAll)}
                            className="px-6 py-2.5 bg-white border border-zinc-300 text-zinc-700 font-medium text-sm rounded-lg hover:bg-zinc-50 transition-colors shadow-sm inline-flex items-center gap-2"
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