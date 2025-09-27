import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function ReservationFormPage() {
  const [date, setDate] = useState("");
  const [hour, setHour] = useState("");
  const [minute, setMinute] = useState("");
  const [ampm, setAmPm] = useState("");
  const [guests, setGuests] = useState(1);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!date || !hour || !minute || !ampm || guests < 1) {
      alert("Please complete the form before confirming.");
      return;
    }
    navigate("/success", {
      state: {
        date,
        time: `${hour}:${minute} ${ampm}`,
        guests,
      },
    });
  };

  return (
    <main className="app-container">
      <h1 className="title">Little Lemon Reserve</h1>

      <form onSubmit={handleSubmit} className="reservation-form">
        {/* Date */}
        <div className="form-group">
          <label>Date:</label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
        </div>

        {/* Time */}
        <div className="form-group">
          <label>Time:</label>
          <div className="time-select">
            <select value={hour} onChange={(e) => setHour(e.target.value)}>
              <option value="">HH</option>
              {[...Array(12)].map((_, i) => (
                <option key={i + 1} value={i + 1}>
                  {i + 1}
                </option>
              ))}
            </select>
            <select value={minute} onChange={(e) => setMinute(e.target.value)}>
              <option value="">MM</option>
              {["00", "15", "30", "45"].map((m) => (
                <option key={m} value={m}>
                  {m}
                </option>
              ))}
            </select>
            <select value={ampm} onChange={(e) => setAmPm(e.target.value)}>
              <option value="">AM/PM</option>
              <option value="AM">AM</option>
              <option value="PM">PM</option>
            </select>
          </div>
        </div>

        {/* Seats */}
        <div className="form-group">
          <label>How many seats:</label>
          <div className="seats-control">
            <button
              type="button"
              onClick={() => setGuests(Math.max(1, guests - 1))}
            >
              -
            </button>
            <span>{guests}</span>
            <button type="button" onClick={() => setGuests(guests + 1)}>
              +
            </button>
          </div>
        </div>

        {/* Confirm Button */}
        <div className="form-actions">
          <button type="submit" className="confirm-btn">
            Confirm
          </button>
        </div>
      </form>
    </main>
  );
}

export default ReservationFormPage;
