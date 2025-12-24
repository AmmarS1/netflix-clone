// src/components/LoaderSpinner.jsx
import React from "react";
import "./users.css"; // reuse the same CSS file

export default function LoaderSpinner({ visible = true, text = "Loading" }) {
  if (!visible) return null;

  return (
    <div className="overlay-loader" role="status" aria-live="polite" aria-busy="true">
      <div className="loader-box">
        <div className="loader-dots" aria-hidden="true">
          <span className="dot dot-1" />
          <span className="dot dot-2" />
          <span className="dot dot-3" />
        </div>
        <div className="loader-text">{text}…</div>
      </div>
    </div>
  );
}
