import React from "react";
import { Link, useLocation } from "react-router-dom";

function SuccessPage() {
  const location = useLocation();
  const { formData } = location.state || {};

  return (
    <main className="page-container">
      <h2>Reservation Successful 🎉</h2>
      {formData ? (
        <p>
          Thank you <strong>{formData.name}</strong>, your table for{" "}
          {formData.guests} guest(s) on {formData.date} at {formData.time} has
          been reserved.
        </p>
      ) : (
        <p>Your reservation has been confirmed.</p>
      )}
      <Link to="/">
        <button>Back to Home</button>
      </Link>
    </main>
  );
}

export default SuccessPage;
