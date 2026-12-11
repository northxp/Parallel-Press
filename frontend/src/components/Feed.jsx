import { useState, useEffect } from 'react';
import ClusterCard from './ClusterCard';
import { fetchLiveNews } from '../api';

export default function Feed() {
    const [clusters, setClusters] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [currentTime, setCurrentTime] = useState(new Date());

    useEffect(() => {
        const timer = setInterval(() => setCurrentTime(new Date()), 1000);
        return () => clearInterval(timer);
    }, []);

    useEffect(() => {
        const loadData = async () => {
            try {
                const data = await fetchLiveNews();
                setClusters(data.clusters);
            } catch (err) {
                setError("Our servers are currently taking a breather. Please try again in a moment.");
            } finally {
                setLoading(false);
            }
        };
        loadData();
    }, []);

    if (loading) {
        return (
            <div className="max-w-5xl mx-auto px-6 py-32 flex flex-col items-center justify-center text-center">
                <div className="relative w-16 h-16 animate-[spin_3s_linear_infinite]">
                    <div className="absolute inset-0 border-2 border-blue-600 rounded-full opacity-20"></div>
                    <div className="absolute inset-0 border-2 border-blue-600 rounded-full border-t-transparent border-l-transparent rotate-45"></div>
                    <div className="absolute inset-0 border-2 border-blue-600 rounded-full border-b-transparent border-r-transparent -rotate-45"></div>
                </div>
                <p className="mt-6 text-zinc-500 dark:text-zinc-400 font-light tracking-wide text-lg">
                    Curating today's perspectives...
                </p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="max-w-3xl mx-auto px-6 py-32 text-center">
                <h2 className="text-2xl font-bold mb-4 dark:text-zinc-100">We'll be right back.</h2>
                <p className="text-zinc-500 dark:text-zinc-400 text-lg">{error}</p>
            </div>
        );
    }

    return (
        <div className="max-w-5xl mx-auto px-6 lg:px-8 py-12 transition-colors duration-300">

            {/* Feed Header */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10 border-b border-zinc-200 dark:border-zinc-800 pb-6 transition-colors">
                <div>
                    <h1 className="text-4xl font-bold mb-2 dark:text-zinc-100 transition-colors">Today's Briefing</h1>
                    <p className="text-zinc-500 dark:text-zinc-400 transition-colors">
                        Live perspectives from across the nation.
                    </p>
                </div>

                {/* Moved Time to the right */}
                <div className="mt-4 md:mt-0 flex items-center gap-2 text-sm text-zinc-400 dark:text-zinc-500 font-medium">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                    Local Time: {currentTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </div>
            </div>

            {/* The Stories */}
            <div>
                {clusters.length === 0 ? (
                    <p className="text-center text-zinc-500 dark:text-zinc-400 py-10">No overlapping stories found today.</p>
                ) : (
                    clusters.map((cluster) => (
                        <ClusterCard key={cluster.id} cluster={cluster} />
                    ))
                )}
            </div>
        </div>
    );
}