import { useState } from "react";
import Header from "../../components/layout/Header";
import Footer from "../../components/layout/Footer";

function Home() {
  const [count, setCount] = useState(0);

  return (
    <div className="min-h-screen flex flex-col bg-base-600">
      <Header />
      
      <main className="flex-1 max-w-7xl mx-auto p-8 w-full">
        <h1 className="text-3xl font-bold underline text-white text-center mb-8">
          Kevin's React Page
        </h1>
        
        <div className="text-center">
          <button
            className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded transition-colors"
            onClick={() => setCount((count) => count + 1)}
          >
            count is {count}
          </button>
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default Home;