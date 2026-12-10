import { useState, useEffect } from 'react';
import ClusterCard from './ClusterCard';
// Update the API call to the new endpoint
import { fetchLiveNews } from '../api';

export default function Feed() {
    const [clusters, setClusters] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const loadData = async () => {
            try {
                // Change the API endpoint in api.js to /api/clusters
                const data = await fetchLiveNews();

                // The AI returns the exact structure we need!
                setClusters(data.clusters);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        loadData();
    }, []);

    if (loading) {
        return (
            <div className="max-w-5xl mx-auto px-6 py-20 text-center">
                <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-zinc-900"></div>
                <p className="mt-4 text-zinc-500">Fetching live news and running AI analysis (this takes a few seconds)...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="max-w-5xl mx-auto px-6 py-20 text-center text-red-600">
                <p>Error: {error}. Is your Python backend running?</p>
            </div>
        );
    }

    return (
        <div className="max-w-5xl mx-auto px-6 lg:px-8 py-12">
            <div className="flex flex-col md:flex-row justify-between items-end mb-10 border-b border-zinc-200 pb-6">
                <div>
                    <h1 className="text-3xl font-bold text-zinc-900 font-serif mb-2">Today's Coverage</h1>
                    <p className="text-zinc-500">AI-powered framing analysis.</p>
                </div>
            </div>

            <div>
                {clusters.length === 0 ? (
                    <p className="text-center text-zinc-500 py-10">No overlapping stories found today. Check back later!</p>
                ) : (
                    clusters.map((cluster) => (
                        <ClusterCard key={cluster.id} cluster={cluster} />
                    ))
                )}
            </div>
        </div>
    );
}