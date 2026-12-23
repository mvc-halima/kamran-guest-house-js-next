"use client";

import { useState } from "react";

export default function Rooms() {
  const [selectedImage, setSelectedImage] = useState(null);

  return (
    <main className="rooms-page">

      {/* ROOMS HERO */}
      <section className="rooms-hero">
        <span>COMFORT & HOSPITALITY</span>
        <h1>Our Rooms</h1>
        <p>
          Discover comfortable accommodation and
          enjoy a relaxing stay at Kamran Guest House.
        </p>
      </section>

      {/* 2-SEATER ROOM */}
      <section className="room-type-section">
        <div className="room-type-heading">
          <span>COMFORTABLE ACCOMMODATION</span>
          <h2>2-Seater Room</h2>
          <p>
            Enjoy a peaceful and comfortable stay in our
            thoughtfully arranged twin-bed room, complete
            with essential furniture and amenities.
          </p>
        </div>

        <div className="room-pair">
          <img
            src="/DSC_8687.JPG"
            alt="2-seater room at Kamran Guest House"
            onClick={() => setSelectedImage("/DSC_8687.JPG")}
          />

          <img
            src="/DSC_8686%20(1).JPG"
            alt="2-seater guest room interior"
            onClick={() =>
              setSelectedImage("/DSC_8686%20(1).JPG")
            }
          />
        </div>

        <div className="room-details">
          <h3>Room Features</h3>
          <div className="room-features">
            <span>2 Single Beds</span>
            <span>1 Cupboard</span>
            <span>1 Table</span>
            <span>2 Chairs</span>
          </div>
        </div>
      </section>

      {/* 3-SEATER ROOM */}
      <section className="room-type-section room-type-alternate">
        <div className="room-type-heading">
          <span>SPACIOUS & RELAXING</span>
          <h2>3-Seater Room</h2>
          <p>
            Experience extra space and comfort with a
            master bed and two single beds, ideal for
            families and small groups.
          </p>
        </div>

        <div className="room-pair">
          <img
            src="/DSC_8699.JPG"
            alt="3-seater room at Kamran Guest House"
            onClick={() => setSelectedImage("/DSC_8699.JPG")}
          />

          <img
            src="/DSC_8688.JPG"
            alt="3-seater guest room interior"
            onClick={() => setSelectedImage("/DSC_8688.JPG")}
          />
        </div>

        <div className="room-details">
          <h3>Room Features</h3>
          <div className="room-features">
            <span>1 Master Bed</span>
            <span>2 Single Beds</span>
            <span>1 Cupboard</span>
            <span>1 Table</span>
            <span>2 Chairs</span>
          </div>
        </div>
      </section>

      {/* BOOKING CTA */}
      <section className="rooms-booking">
        <h2>Ready to Plan Your Stay?</h2>
        <p>
          Choose your preferred room and experience
          comfort and warm hospitality at Kamran Guest House.
        </p>

        <a href="/booking" className="book-button">
          Book Your Stay
        </a>
      </section>

      {/* FULL IMAGE POPUP */}
      {selectedImage && (
        <div
          className="room-image-popup"
          onClick={() => setSelectedImage(null)}
        >
          <button
            className="room-popup-close"
            onClick={() => setSelectedImage(null)}
            aria-label="Close image"
          >
            &times;
          </button>

          <img
            src={selectedImage}
            alt="Full room view"
            onClick={(event) => event.stopPropagation()}
          />
        </div>
      )}

    </main>
  );
}
