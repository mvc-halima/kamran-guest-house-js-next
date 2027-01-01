
"use client";

import { useEffect, useState } from "react";

const roomImages = [
  "/DSC_8687.webp",
  "/DSC_8686.webp",
  "/DSC_8699.webp",
  "/DSC_8688.webp",
];

export default function Rooms() {
  const [selectedImage, setSelectedImage] = useState(null);
  const [imagesReady, setImagesReady] = useState(false);

  useEffect(() => {
    let cancelled = false;

    const preloadImages = roomImages.map((src) => {
      return new Promise((resolve) => {
        const image = new Image();
        image.src = src;

        if (image.complete) {
          resolve();
        } else {
          image.onload = resolve;
          image.onerror = resolve;
        }
      });
    });

    Promise.all(preloadImages).then(() => {
      if (!cancelled) setImagesReady(true);
    });

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <main className="rooms-page">

      {/* ROOMS HERO */}
      <section className="rooms-hero rooms-hero-full">

        <div className="rooms-hero-slideshow">
          {roomImages.map((image, index) => (
            <div
              key={image}
              className={`rooms-hero-slide rooms-slide-${index + 1} ${
                imagesReady ? "rooms-images-ready" : ""
              }`}
            >
              <img
                src={image}
                alt={`Kamran Guest House room ${index + 1}`}
                fetchPriority={index === 0 ? "high" : "auto"}
                loading={index === 0 ? "eager" : "lazy"}
              />
            </div>
          ))}
        </div>

        <div className="rooms-hero-overlay"></div>

        {/* SMALL WHITE HOME BUTTON */}
        <a
          href="/"
          className="rooms-home-button"
          aria-label="Go to Home"
          title="Go to Home"
        >
          <span>⌂</span>
          <span>Home</span>
        </a>

        <div className="rooms-hero-content">
          <span>COMFORT & HOSPITALITY</span>

          <h1>Discover Your Comfort</h1>

          <p>
            Thoughtfully arranged rooms designed to make
            your stay at Kamran Guest House relaxing and memorable.
          </p>

          {/* COMPACT OCCUPANCY OPTIONS */}
          <div className="occupancy-options">

            <a href="#two-occupancy" className="occupancy-option">
              <span className="occupancy-icon">🛏️</span>
              <span className="occupancy-label">2 Occupancy</span>
              <span className="occupancy-arrow">Explore Room ↓</span>
            </a>

            <a href="#three-occupancy" className="occupancy-option">
              <span className="occupancy-icon">🛏️</span>
              <span className="occupancy-label">3 Occupancy</span>
              <span className="occupancy-arrow">Explore Room ↓</span>
            </a>

          </div>
        </div>

        <div className="rooms-hero-bottom">
          <span>CHOOSE YOUR PREFERRED ACCOMMODATION</span>
        </div>

      </section>

      {/* 2-SEATER ROOM */}
      <section className="room-type-section" id="two-occupancy">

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
            src="/DSC_8687.webp"
            alt="2-seater room at Kamran Guest House"
            onClick={() => setSelectedImage("/DSC_8687.webp")}
          />

          <img
            src="/DSC_8686.webp"
            alt="2-seater guest room interior"
            onClick={() => setSelectedImage("/DSC_8686.webp")}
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
      <section
        className="room-type-section room-type-alternate"
        id="three-occupancy"
      >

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
            src="/DSC_8699.webp"
            alt="3-seater room at Kamran Guest House"
            onClick={() => setSelectedImage("/DSC_8699.webp")}
          />

          <img
            src="/DSC_8688.webp"
            alt="3-seater guest room interior"
            onClick={() => setSelectedImage("/DSC_8688.webp")}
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

      {/* BOOKING SECTION */}
      <section className="rooms-booking">
        <span>YOUR COMFORTABLE STAY AWAITS</span>

        <h2>Ready to Plan Your Stay?</h2>

        <p>
          Choose your preferred room and experience
          comfort and warm hospitality at Kamran Guest House.
        </p>

        <a href="/booking" className="book-button">
          Book Your Stay
        </a>
      </section>

      {/* FULL-SIZE IMAGE POPUP */}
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
            alt="Full-size room photograph"
            onClick={(event) => event.stopPropagation()}
          />
        </div>
      )}

    </main>
  );
}
