import Navbar from './components/Navbar';
import Feed from './components/Feed';
import Footer from './components/Footer';

function App() {
    return (
        <div className="min-h-screen bg-[#fafafa] dark:bg-zinc-950 flex flex-col transition-colors duration-300">
            <Navbar />
            <main className="flex-grow">
                <Feed />
            </main>
            <Footer />
        </div>
    );
}

export default App;