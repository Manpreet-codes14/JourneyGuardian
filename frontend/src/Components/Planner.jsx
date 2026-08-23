import { useEffect, useState } from "react";
import "./Planner.css";

import Mountain1 from "../assets/Planner/Mountain 1.jpg";
import Mountain2 from "../assets/Planner/Mountain 2.jpg";
import Mountain3 from "../assets/Planner/Mountain 3.jpg";

import City1 from "../assets/Planner/City 1.jpg";
import City2 from "../assets/Planner/City 2.jpg";
import City3 from "../assets/Planner/City 3.jpg";

import Beach1 from "../assets/Planner/Beach 1.jpg";
import Beach2 from "../assets/Planner/Beach 2.jpg";
import Beach3 from "../assets/Planner/Beach 3.jpg";

function Planner({ onClose ,onJourneyGenerated }) {

  const [travelStyle, setTravelStyle] = useState("Comfort");
  const [travellers, setTravellers] = useState(1);
  const [origin, setOrigin] = useState("");
  const [destination, setDestination] = useState("");
  const [departureDate, setDepartureDate] = useState("");
   const [budget, setBudget] = useState("");
   const [duration, setDuration] = useState("");
    const generateJourney = async () => {
  try {
    const response = await fetch("http://localhost:5000/api/plan", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        origin,
        destination,
        departureDate,
        budget,
        duration,
        travelStyle,
        travellers,
      }),
    });

    const data = await response.json();

    console.log("JourneyGuardian response:", data);

    if (data.success) {
      onJourneyGenerated(data);
    } else {
      console.error(
        "Journey generation failed:",
        data.message
      );
    }

  } catch (error) {
    console.error(
      "Error generating journey:",
      error
    );
  }
};

  const backgroundImages = [
    Mountain1,
    Mountain2,
    Mountain3,
    Beach1,
    Beach2,
    Beach3,
    City1,
    City2,
    City3,
  ];

  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  // Change background every 3 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) =>
        (prevIndex + 1) % backgroundImages.length
      );
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="planner-overlay">

  <div
    className="planner-background"
    style={{
      backgroundImage: `url("${backgroundImages[currentImageIndex]}")`,
    }}
  />

  <div className="planner-card">

        <button className="planner-close" onClick={onClose}>
          ✕
        </button>

        <div className="planner-header">
          <span>✦ JOURNEYGUARDIAN AI</span>

          <h1>Where to next?</h1>

          <p>
            Tell me your goal, I'll craft the perfect journey.
          </p>
        </div>

        <div className="planner-form">
        {/* Starting From */}
<div className="planner-field">
  <div className="field-icon">🛫</div>

  <div className="field-content">
    <label>Starting From</label>

    <input
      type="text"
      placeholder="e.g. Delhi"
      value={origin}
      onChange={(e) => setOrigin(e.target.value)}
    />
  </div>
</div>

          {/* Destination */}
          <div className="planner-field">
            <div className="field-icon">📍</div>

            <div className="field-content">
              <label>Destination</label>

              <input
                type="text"
                placeholder="e.g. Manali, Himachal Pradesh"
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
              />
            </div>
          </div>
          {/* Departure Date */}
<div className="planner-field">
  <div className="field-icon">🗓️</div>

  <div className="field-content">
    <label>Departure Date</label>

    <input
      type="date"
      value={departureDate}
      onChange={(e) => setDepartureDate(e.target.value)}
    />
  </div>
</div>

          {/* Budget */}
          <div className="planner-field">
            <div className="field-icon">💰</div>

            <div className="field-content">
              <label>Budget</label>

              <input
                type="text"
                placeholder="₹15,000"
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
              />

              <small>Total budget</small>
            </div>
          </div>

          {/* Duration */}
          <div className="planner-field">
            <div className="field-icon">📅</div>

            <div className="field-content">
              <label>Duration</label>

              <input
                type="text"
                placeholder="4 Days / 3 Nights"
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
              />
            </div>
          </div>

          {/* Travel Style */}
          <div className="planner-field travel-style-field">

            <div className="field-icon">🎒</div>

            <div className="field-content">

              <label>Travel Style</label>

              <div className="style-options">

                <button
                  type="button"
                  className={travelStyle === "Budget" ? "active" : ""}
                  onClick={() => setTravelStyle("Budget")}
                >
                  Budget
                </button>

                <button
                  type="button"
                  className={travelStyle === "Comfort" ? "active" : ""}
                  onClick={() => setTravelStyle("Comfort")}
                >
                  Comfort
                </button>

                <button
                  type="button"
                  className={travelStyle === "Luxury" ? "active" : ""}
                  onClick={() => setTravelStyle("Luxury")}
                >
                  Luxury
                </button>

              </div>

            </div>
          </div>

          {/* Travellers */}
          <div className="planner-field">

            <div className="field-icon">👥</div>

            <div className="field-content">

              <label>Travellers</label>

              <span className="traveller-text">
                {travellers}{" "}
                {travellers === 1 ? "Person" : "People"}
              </span>

            </div>

            <div className="traveller-buttons">

              <button
                type="button"
                onClick={() =>
                  setTravellers(Math.max(1, travellers - 1))
                }
              >
                −
              </button>

              <button
                type="button"
                onClick={() =>
                  setTravellers(travellers + 1)
                }
              >
                +
              </button>

            </div>
          </div>

          {/* Generate */}
          <button className="generate-btn"
          onClick={generateJourney}
            >
            Generate My Journey ✨
          </button>

          <p className="planner-note">
            It takes less than 30 seconds
          </p>

        </div>

      </div>

    </div>
  );
}

export default Planner;