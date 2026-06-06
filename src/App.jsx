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
          title="Typography"
          text="Using CSS Variables"
        />

        <FeatureCard
          title="Spacing"
          text="Flexbox and Grid Layouts"
        />

        <FeatureCard
          title="Responsive"
          text="Mobile Friendly Design"
        />
      </div>
    </>
  );
}

export default App;