import Navbar from './components/Navbar';
import Feed from './components/Feed';
import Footer from './components/Footer';

function App() {
    return (
        <div className="min-h-screen bg-[#fafafa] flex flex-col">
            <Navbar />
            <main className="flex-grow">
                <Feed />
            </main>
            <Footer />
        </div>
    );
}

export default App;