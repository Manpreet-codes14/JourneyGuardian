import { useState } from "react";
import "./Hero.css";
import Planner from "./Planner";
import Results from "./Results";
import DemoVideo from "../assets/demo-video.mp4";


function Hero() {
  const [showPlanner, setShowPlanner] = useState(false);
  const [journeyData, setJourneyData] = useState(null);
  const [showDemo, setShowDemo] = useState(false);
  if (journeyData) {
  return (
    <Results
      journey={journeyData.journey}
      onBack={() => setJourneyData(null)}
    />
  );
}
  return (
    <section className="hero">

      <div className="hero-content">

        <div className="hero-label">
          ✦ YOUR AUTONOMOUS AI TRAVEL AGENT
        </div>

        <h1>
          Your Journey,
          <br />
          <span>Guarded by AI.</span>
        </h1>

        <p className="hero-description">
          JourneyGuardian plans your trip, watches for disruptions,
          and adapts your journey in real time — so you can focus
          on the experience, not the uncertainty.
        </p>

        <div className="hero-buttons">

          <button
            className="plan-btn"
            onClick={() => setShowPlanner(true)}
          >
            ✨ Plan My Journey
          </button>
                 <button
                 className="demo-btn"
                  onClick={() => setShowDemo(true)}
                        >
                       ▶ Watch AI Demo
                       </button>
        </div>

        <div className="hero-pillars">
          <span>PLAN</span>
          <span>•</span>
          <span>PREDICT</span>
          <span>•</span>
          <span>PROTECT</span>
          <span>•</span>
          <span>ADAPT</span>
        </div>

      </div>


      <div className="hero-visual">

        <div className="ai-card">

          <div className="ai-card-top">
            <span className="status-dot"></span>
            <span>JourneyGuardian AI</span>
            <span className="live">LIVE</span>
          </div>

          <div className="ai-main">

            <div className="globe">
              🧭
            </div>

            <h3>
              Your journey is being
              <br />
              <span>intelligently monitored.</span>
            </h3>

            <p>
              Planning • Weather • Routes • Prices
            </p>

          </div>

          <div className="ai-stats">

            <div>
              <strong>92%</strong>
              <span>Journey Ready</span>
            </div>

            <div>
              <strong>₹15K</strong>
              <span>Budget</span>
            </div>

            <div>
              <strong>4D</strong>
              <span>Duration</span>
            </div>

          </div>

        </div>

        <div className="floating-card weather-card">
          🌤️
          <div>
            <strong>Weather monitored</strong>
            <small>AI is watching your route</small>
          </div>
        </div>

        <div className="floating-card adapt-card">
          🔄
          <div>
            <strong>Adaptive planning</strong>
            <small>Ready to replan when needed</small>
          </div>
        </div>

          </div>

        {showPlanner && (
        <Planner
       onClose={() => setShowPlanner(false)}
        onJourneyGenerated={(data) => {
         setJourneyData(data);
        setShowPlanner(false);
       }}
        />
      )}
      {showDemo && (
  <div
    className="demo-modal"
    onClick={() => setShowDemo(false)}
  >
    <div
      className="demo-modal-content"
      onClick={(e) => e.stopPropagation()}
    >
      <button
        className="demo-close"
        onClick={() => setShowDemo(false)}
      >
        ✕
      </button>

      <video
        className="demo-video"
        src={DemoVideo}
        controls
        autoPlay
      />
    </div>
  </div>
)}

    </section>
  );
}

export default Hero;