import Dashboard from "./componets/Dashboard";
import Footer from "./componets/Footer";
import Header from "./componets/Header";
import OrdinalsPriceAlert from "./componets/Header";

function App() {
  return (
    <main>
      <div className="min-h-screen bg-linear-to-br p-6 from-orange-50 via-white to-amber-50">
        <Header />
        <Dashboard />
        <Footer />
      </div>
    </main>
  );
}

export default App;
