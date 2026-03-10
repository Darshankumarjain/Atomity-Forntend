import FeatureSection from "./components/FeatureSection";

function App() {
  return (
    <div className="min-h-screen bg-black text-white">
      <section className="min-h-screen flex items-center justify-center">
        <h1 className="text-5xl font-bold text-center">
          Atomity Cloud Optimization
        </h1>
      </section>

      <FeatureSection />
    </div>
  );
}

export default App;