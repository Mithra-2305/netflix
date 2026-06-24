import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

function Payment() {
  const navigate = useNavigate();
  const location = useLocation();
  const selectedPlan = location.state?.plan || {
    name: localStorage.getItem("selectedPlan") || "Standard",
    price: "",
  };

  const [fname, setFname] = useState("");
  const [lname, setLname] = useState("");
  const [email, setEmail] = useState("");
  const [card, setCard] = useState("");

  const payNow = (e) => {
    e.preventDefault();
    if (!fname || !lname || !email || !card) {
      alert("Please fill all fields");
      return;
    }

    localStorage.setItem("paid", "true");
    alert("Payment Successful");
    navigate("/home");
  };

  return (
    <div className="payment-page">
      <form className="payment-box" onSubmit={payNow}>
        <div className="payment-logo">NETFLIX</div>

        <h2>Complete Your Payment</h2>

        <p>
          Secure and encrypted payment for your Netflix membership.
        </p>

        <div className="payment-plan">
          <span>Selected Plan</span>
          <strong>{selectedPlan.name}</strong>
          {selectedPlan.price ? <small>{selectedPlan.price}</small> : null}
        </div>

        <input
          type="text"
          placeholder="First Name"
          value={fname}
          onChange={(e) => setFname(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="Last Name"
          value={lname}
          onChange={(e) => setLname(e.target.value)}
          required
        />

        <input
          type="email"
          placeholder="Email Address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="Card Number"
          value={card}
          onChange={(e) => setCard(e.target.value)}
          required
        />

        <button type="submit" className="payment-btn">
          Pay Now
        </button>

        <div className="payment-footer">
          Secure • Fast • Trusted Payments
        </div>
      </form>
    </div>
  );
}

export default Payment;