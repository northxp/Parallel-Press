import ClusterCard from './ClusterCard';
import { mockClusters } from '../mockData';

export default function Feed() {
    return (
        <div className="max-w-5xl mx-auto px-6 lg:px-8 py-12">

            {/* Feed Header */}
            <div className="flex flex-col md:flex-row justify-between items-end mb-10 border-b border-zinc-200 pb-6">
                <div>
                    <h1 className="text-3xl font-bold text-zinc-900 font-serif mb-2">Today's Coverage</h1>
                    <p className="text-zinc-500">Comparing {mockClusters.length} stories across 10 major outlets.</p>
                </div>

                {/* Fake Filters */}
                <div className="flex gap-2 mt-4 md:mt-0">
                    <button className="px-4 py-2 bg-white border border-zinc-300 rounded-lg text-sm font-medium text-zinc-700 hover:bg-zinc-50">All Topics</button>
                    <button className="px-4 py-2 bg-zinc-900 text-white rounded-lg text-sm font-medium hover:bg-zinc-800">Latest</button>
                </div>
            </div>

            {/* The Stories */}
            <div>
                {mockClusters.map((cluster) => (
                    <ClusterCard key={cluster.id} cluster={cluster} />
                ))}
            </div>

        </div>
    );
}