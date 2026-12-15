
"use client";

import { useState } from "react";

export default function BookingPage() {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  async function handleBooking(event) {
    event.preventDefault();

    setLoading(true);
    setMessage("");

    const form = event.currentTarget;
    const formData = new FormData(form);

    const bookingData = {
      name: formData.get("name"),
      phone: formData.get("phone"),
      checkIn: formData.get("checkIn"),
      checkOut: formData.get("checkOut"),
      guests: Number(formData.get("guests"))
    };

    try {
      const response = await fetch("/api/bookings", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(bookingData)
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Booking failed.");
      }

      setMessage("Your booking request was submitted successfully!");
      form.reset();

    } catch (error) {
      setMessage(error.message || "Unable to submit booking. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="booking-page">

      <a href="/" className="booking-back-link">
        ← Back to Home
      </a>

      <div className="booking-page-container">

        <div className="booking-page-heading">
          <p className="section-label">RESERVE YOUR STAY</p>

          <h1>Book Your Stay</h1>

          <p>
            Welcome to Kamran Guest House.
            Complete the form below to request your reservation.
          </p>
        </div>

        <form className="large-booking-form" onSubmit={handleBooking}>

          <div className="booking-form-grid">

            <div className="booking-field">
              <label htmlFor="name">Full Name</label>
              <input
                id="name"
                type="text"
                name="name"
                placeholder="Enter your full name"
                required
              />
            </div>

            <div className="booking-field">
              <label htmlFor="phone">Phone Number</label>
              <input
                id="phone"
                type="tel"
                name="phone"
                placeholder="Enter your phone number"
                required
              />
            </div>

            <div className="booking-field">
              <label htmlFor="checkIn">Check-In Date</label>
              <input
                id="checkIn"
                type="date"
                name="checkIn"
                required
              />
            </div>

            <div className="booking-field">
              <label htmlFor="checkOut">Check-Out Date</label>
              <input
                id="checkOut"
                type="date"
                name="checkOut"
                required
              />
            </div>

            <div className="booking-field booking-guests-field">
              <label htmlFor="guests">Number of Guests</label>
              <select
                id="guests"
                name="guests"
                defaultValue=""
                required
              >
                <option value="" disabled>Select guests</option>
                <option value="1">1 Guest</option>
                <option value="2">2 Guests</option>
                <option value="3">3 Guests</option>
                <option value="4">4 Guests</option>
                <option value="5">5+ Guests</option>
              </select>
            </div>

          </div>

          <button type="submit" disabled={loading}>
            {loading ? "Submitting..." : "Submit Booking Request"}
          </button>

          {message && (
            <p className="booking-message" role="status">
              {message}
            </p>
          )}

        </form>
      </div>
    </main>
  );
}
