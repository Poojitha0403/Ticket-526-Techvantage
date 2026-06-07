import "./App.css";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import FeatureCard from "./components/FeatureCard";

function App() {
  return (
    <>
      <Navbar />

      <Hero />

      <div className="cards">
        <FeatureCard
          title="Increased Efficiency"
          text="Streamline your workflow and save time."
        />

        <FeatureCard
          title="Improved Cooperation"
          text="Foster teamwork and communication."
        />

        <FeatureCard
          title="Data Security"
          text="Ensure safety and privacy of valuable data."
        />
      </div>
    </>
  );
}

export default App;