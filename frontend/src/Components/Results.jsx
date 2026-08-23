import "./Results.css";

function Results({ journey, onBack }) {
 const weather = journey?.weather;

const todayWeather = weather?.forecast?.[0] || null;

const activities =
  journey?.activities?.places || [];

const hotels =
  journey?.hotels?.hotels || [];
  const dailyPlan =
  journey?.dailyPlan || [];

  const budget = Number(journey?.request?.budget) || 15000;
  const travellers = Number(journey?.request?.travellers) || 1;

  // DEMO BUDGET
  const accommodation = Math.round(budget * 0.35);
  const food = Math.round(budget * 0.20);
  const transport = Math.round(budget * 0.15);
  const activityBudget = Math.round(budget * 0.15);
  const emergency = Math.round(budget * 0.10);
  const miscellaneous = budget - (
    accommodation +
    food +
    transport +
    activityBudget +
    emergency
  );

  const remaining = Math.round(budget * 0.41);

  const getActivityImage = (index) => {
    const images = [
      "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=500&q=80",
    ];

    return images[index % images.length];
  };

  const getHotelImage = (index) => {
    const images = [
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1564501049412-61c2a3083791?auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=500&q=80",
    ];

    return images[index % images.length];
  };

  return (
    <div className="results-page">

      {/* TOP NAV */}
      <header className="results-navbar">

        <div className="brand">
          <div className="brand-icon">✦</div>

          <div>
            <h2>JourneyGuardian</h2>
            <span>AI Travel Companion</span>
          </div>
        </div>

        <div className="destination-title">
          <span>📍</span>
          {journey?.request?.destination || "Your Destination"}
        </div>

        <div className="nav-actions">
          <button>⌯ Share Trip</button>
          <span>⋮</span>
        </div>

      </header>


      {/* MAIN LAYOUT */}
      <main className="results-layout">

        {/* LEFT SIDEBAR */}
        <aside className="results-sidebar">

          <div className="trip-card">

            <div className="trip-image">
              <img
                src="https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=700&q=80"
                alt="Trip"
              />

              <div className="trip-overlay">

                <span>My Trip to</span>

                <h1>
                  {journey?.request?.destination || "Manali"}
                </h1>

                <p>JourneyGuardian AI</p>

              </div>
            </div>


            <div className="prepared">

              <div className="progress-ring">
                <span>90%</span>
              </div>

              <div>
                <strong>Journey</strong>
                <strong>Prepared</strong>
              </div>

            </div>


            <div className="trip-status">

              <div>
                <span>🟢</span>
                <p>Tickets</p>
                <small>Confirmed</small>
              </div>

              <div>
                <span>🏨</span>
                <p>Stay</p>
                <small>Available</small>
              </div>

              <div>
                <span>🟣</span>
                <p>Permits</p>
                <small>Not Required</small>
              </div>

            </div>

          </div>


          {/* WEATHER UPDATE */}
          <div className="side-card">

            <div className="side-icon weather-icon">
              ☁️
            </div>

            <div className="side-content">

              <h3>Weather Update</h3>

              <p>
                Weather conditions checked for your journey.
              </p>

              <span>Carry appropriate clothing ☂️</span>

            </div>

            <strong className="side-temp">
             {todayWeather?.temperature?.max ?? "--"}°C
             </strong>

          </div>


          {/* AI RECOMMENDATION */}
          <div className="side-card ai-card">

            <div className="side-icon ai-icon">
              ✦
            </div>

            <div className="side-content">

              <h3>AI Recommendation</h3>

              <p>
                Explore the best attractions based on
                your travel preferences.
              </p>

              <button>View Details →</button>

            </div>

          </div>


          {/* BUDGET OVERVIEW */}
          <div className="budget-overview">

            <h3>Budget Overview</h3>

            <div className="budget-values">

              <div>
                <span>Total Budget</span>
                <strong>₹{budget.toLocaleString()}</strong>
              </div>

              <div>
                <span>Remaining</span>
                <strong className="green">
                  ₹{remaining.toLocaleString()}
                </strong>
              </div>

            </div>

            <div className="progress-bar">
              <div style={{ width: "59%" }}></div>
            </div>

            <small>41% Left</small>

          </div>

        </aside>


        {/* RIGHT CONTENT */}
        <section className="results-content">


          {/* WEATHER */}
          <div className="top-grid">

            <div className="dashboard-card weather-card">

              <div className="card-title">
                <span>☁️</span>
                <h2>Weather Forecast</h2>
              </div>

              <div className="weather-main">

                <div className="weather-big">

                  <span className="weather-symbol">🌧️</span>

                  <div>
                   <strong>
                     {todayWeather?.temperature?.max ?? "--"}°C
                    </strong>
                    <span>
                      Weather in{" "}
                      {journey?.request?.destination}
                    </span>
                  </div>

                </div>

                <div className="weather-details">

                  <div>
  <span>Min</span>
  <strong>
    {todayWeather?.temperature?.min ?? "--"}°C
  </strong>
     </div>

      <div>
  <span>Max</span>
  <strong>
    {todayWeather?.temperature?.max ?? "--"}°C
       </strong>
         </div>

          <div>
  <span>Rain Chance</span>
  <strong>
    {todayWeather?.precipitationProbability ?? "--"}%
  </strong>
          </div>

                </div>

              </div>

            </div>


            {/* FAIR PRICE */}
            <div className="dashboard-card fair-price">

              <div>

                <div className="card-title">
                  <span>💜</span>
                  <h2>Fair Price Assistant</h2>
                </div>

                <p>
                  Check local prices before you buy.
                </p>

                <button className="purple-btn">
                  Check Now
                </button>

              </div>

              <div className="price-image">
                🧣
              </div>

            </div>

          </div>


          {/* BUDGET */}
          <div className="budget-grid">

            <div className="dashboard-card budget-plan">

              <div className="card-title">
                <span>▣</span>
                <h2>Budget Plan <small>(Estimated)</small></h2>
              </div>

              <div className="budget-plan-content">

                <div className="donut">

                  <div>
                    <strong>
                      ₹{budget.toLocaleString()}
                    </strong>
                    <span>Total Budget</span>
                  </div>

                </div>


                <div className="budget-list">

                  <div>
                    <span>🟣 Accommodation</span>
                    <strong>₹{accommodation.toLocaleString()}</strong>
                  </div>

                  <div>
                    <span>🔵 Food</span>
                    <strong>₹{food.toLocaleString()}</strong>
                  </div>

                  <div>
                    <span>🟢 Transport</span>
                    <strong>₹{transport.toLocaleString()}</strong>
                  </div>

                  <div>
                    <span>🟡 Activities</span>
                    <strong>₹{activityBudget.toLocaleString()}</strong>
                  </div>

                  <div>
                    <span>🟠 Emergency</span>
                    <strong>₹{emergency.toLocaleString()}</strong>
                  </div>

                  <div>
                    <span>🔴 Miscellaneous</span>
                    <strong>₹{miscellaneous.toLocaleString()}</strong>
                  </div>

                </div>

              </div>


              <div className="traveller-budget">

                <div>
                  <span>Per Traveller</span>
                  <strong>
                    ₹{Math.round(
                      budget / travellers
                    ).toLocaleString()}
                  </strong>
                </div>

                <div>
                  <span>Travellers</span>
                  <strong>{travellers}</strong>
                </div>

              </div>

            </div>


            {/* BUDGET SUMMARY */}
            <div className="dashboard-card budget-summary">

              <div className="card-title">
                <span>💼</span>
                <h2>Budget Summary</h2>
              </div>

              <div className="summary-values">

                <div>
                  <span>Total Budget</span>
                  <strong>
                    ₹{budget.toLocaleString()}
                  </strong>
                </div>

                <div>
                  <span>Remaining</span>
                  <strong className="green">
                    ₹{remaining.toLocaleString()}
                  </strong>
                </div>

              </div>

              <div className="summary-progress">
                <div style={{ width: "59%" }}></div>
              </div>

              <div className="overpricing">

                <strong>⚠ Possible Overpricing</strong>

                <p>
                  Compare local prices before purchasing.
                </p>

                <button>View Details</button>

              </div>

              <div className="fair-offer">

                <div>
                  <span>Suggested Fair Price</span>
                  <strong>₹1,000</strong>
                </div>

                <button>Use This Offer</button>

              </div>

            </div>

          </div>


          {/* ITINERARY */}
          <div className="dashboard-card itinerary-section">

            <div className="section-header">

              <div className="card-title">
                <span>▣</span>
                <h2>Your Itinerary</h2>
              </div>

              <button>View Full Itinerary →</button>

            </div>


            <div className="itinerary-grid">

              {dailyPlan.map((day, index) => (

                <div className="day-card" key={day.day}>

                  <div
                    className="day-image"
                    style={{
                      backgroundImage:
                        `url(${getActivityImage(index)})`
                    }}
                  >
                    <span>Day {day.day}</span>
                  </div>

                  <div className="day-content">

                   <h3>
                  {day.title}
                       </h3>

                    <ul>
                      <li>Explore local attractions</li>
                      <li>Enjoy local food</li>
                      <li>Relax & return to hotel</li>
                    </ul>

                  </div>

                </div>

              ))}

            </div>

          </div>


          {/* ACTIVITIES + HOTELS */}
          <div className="bottom-grid">


            {/* ACTIVITIES */}
            <div className="dashboard-card listing-card">

              <div className="section-header">

                <div className="card-title">
                  <span>✦</span>
                  <h2>Top Activities</h2>
                </div>

                <button>View All →</button>

              </div>


              <div className="listing-grid">

                {activities.slice(0, 5).map((place, index) => (

                  <div className="place-card" key={place.id}>

                    <img
                      src={getActivityImage(index)}
                      alt={place.name}
                    />

                    <div>

                      <h3>{place.name}</h3>

                      <span>
                        ⭐ {(4.3 + index * 0.1).toFixed(1)}
                      </span>

                      <small>
                        {place.category || "Attraction"}
                      </small>

                    </div>

                  </div>

                ))}

              </div>

            </div>


            {/* HOTELS */}
            <div className="dashboard-card listing-card">

              <div className="section-header">

                <div className="card-title">
                  <span>🏨</span>
                  <h2>Top Hotels</h2>
                </div>

                <button>View All →</button>

              </div>


              <div className="listing-grid">

                {hotels.slice(0, 4).map((hotel, index) => (

                  <div className="place-card" key={hotel.id}>

                    <img
                      src={getHotelImage(index)}
                      alt={hotel.name}
                    />

                    <div>

                      <h3>{hotel.name}</h3>

                      <span>
                        ⭐ {(4.2 + index * 0.1).toFixed(1)}
                      </span>

                      <small>
                        {hotel.type || "Hotel"}
                      </small>

                    </div>

                  </div>

                ))}

              </div>

            </div>

          </div>


        </section>

      </main>


      {/* BOTTOM NAV */}
      <nav className="bottom-nav">

        <button className="active">
          🏠
          <span>Home</span>
        </button>

        <button>
          🗓️
          <span>Itinerary</span>
        </button>

        <button className="ai-button">
          ✦
        </button>

        <button>
          🔔
          <span>Alerts</span>
        </button>

        <button>
          👤
          <span>Profile</span>
        </button>

      </nav>

    </div>
  );
}

export default Results;