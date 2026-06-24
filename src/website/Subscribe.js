import React from "react";
import { Link, useNavigate } from "react-router-dom";

function Subscribe() {
  const navigate = useNavigate();

  const plans = [
    {
      name: "Basic",
      price: "$199/month",
      quality: "Good quality",
      devices: "1 screen",
    },
    {
      name: "Standard",
      price: "$399/month",
      quality: "Better quality",
      devices: "2 screens",
    },
    {
      name: "Premium",
      price: "$599/month",
      quality: "Best quality",
      devices: "4 screens",
    },
  ];

  return (
    <div className="home-page">
      <div className="movies-navbar">
        <div className="logo">N</div>

        <div className="movies-nav-right">
          <div className="movies-nav-links">
            <Link to="/home">Home</Link>
            <Link to="/movies">Movies</Link>
            <Link to="/games">Games</Link>
            <Link to="/browse">Browse</Link>
          </div>
        </div>
      </div>

      <div className="plans-only-container">
        <div className="plans-section plans-only-section">
          <div className="plans-header center">
            <h2>Subscription Plans</h2>
            <p>Pick a plan and continue to payment.</p>
          </div>

          <div className="plans-grid">
            {plans.map((plan) => (
              <button
                type="button"
                className="plan-card plan-card-button"
                key={plan.name}
                onClick={() => {
                  localStorage.setItem("selectedPlan", plan.name);
                  navigate("/payment", { state: { plan } });
                }}
              >
                <h3>{plan.name}</h3>
                <div className="plan-price">{plan.price}</div>
                <p>{plan.quality}</p>
                <p>{plan.devices}</p>
                <span className="plan-action">Tap to continue</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Subscribe;