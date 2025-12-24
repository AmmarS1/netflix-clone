// src/components/CTASection.jsx
import React, { useState } from "react";
import "../index.css"; // ensure CSS is loaded

export default function CTASection({ onGetStarted }) {
  const [email, setEmail] = useState("");

  function handleClick() {
    if (onGetStarted) return onGetStarted(email);
    if (!email.trim()) {
      alert("Please enter your email address.");
      return;
    }
    alert(`Thanks — we'll send details to ${email}`);
  }

  return (
    <section className="cta-section" aria-label="Create or restart membership">
      <div className="cta-inner">
        <h3 className="cta-heading">
          Ready to watch? Enter your email to create or restart your membership.
        </h3>

        <div className="cta-form">
          <input
            className="cta-input"
            type="email"
            placeholder="Email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            aria-label="Email address"
          />

          <button className="cta-button" onClick={handleClick} aria-label="Get Started">
            Get Started
            <span className="cta-arrow" aria-hidden="true">›</span>
          </button>
        </div>
      </div>
    </section>
  );
}
