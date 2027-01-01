
"use client";

import { useEffect, useState } from "react";

const roomImages = [
  "/DSC_8687.webp",
  "/DSC_8686.webp",
  "/DSC_8699.webp",
  "/DSC_8688.webp",
];

function OccupancyIcon({ people }) {
  return (
    <svg
      width="25"
      height="22"
      viewBox="0 0 32 26"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {Array.from({ length: people }).map((_, index) => {
        const positions =
          people === 2 ? [10, 22] : [6, 16, 26];

        return (
          <g key={index}>
            <circle
              cx={positions[index]}
              cy="6"
              r="3.5"
              fill="currentColor"
            />
            <path
              d={`M${positions[index] - 5} 22V17C${positions[index] - 5} 13.5 ${positions[index] - 2.5} 12 ${positions[index]} 12C${positions[index] + 2.5} 12 ${positions[index] + 5} 13.5 ${positions[index] + 5} 17V22Z`}
              fill="currentColor"
            />
          </g>
        );
      })}
    </svg>
  );
}

export default function Rooms() {
  const [selectedImage, setSelectedImage] = useState(null);
  const [imagesReady, setImagesReady] = useState(false);

  useEffect(() => {
    let cancelled = false;

    const firstImage = new Image();

    firstImage.src = roomImages[0];

    const showFirstImage = () => {
      if (!cancelled) {
        setImagesReady(true);
      }
    };

    if (firstImage.complete && firstImage.naturalWidth > 0) {
      showFirstImage();
    } else {
      firstImage.onload = showFirstImage;
      firstImage.onerror = showFirstImage;
    }

    // Preload the remaining images without delaying the first image.
    roomImages.slice(1).forEach((src) => {
      const image = new Image();
      image.src = src;
    });

    return () => {
      cancelled = true;
      firstImage.onload = null;
      firstImage.onerror = null;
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
                decoding="async"
              />
            </div>
          ))}
        </div>

        <div className="rooms-hero-overlay"></div>

        {/* TOP HOME BUTTON */}
        <a
          href="/"
          className="rooms-home-button"
          aria-label="Go to Home"
          title="Home"
        >
          <svg
            viewBox="0 0 24 24"
            width="17"
            height="17"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="m3 10 9-7 9 7" />
            <path d="M5 9v12h14V9" />
            <path d="M9 21v-7h6v7" />
          </svg>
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
              <span className="occupancy-icon">
                <OccupancyIcon people={2} />
              </span>
              <span className="occupancy-label">2 Seater</span>
              <span className="occupancy-arrow">Explore Room ↓</span>
            </a>

            <a href="#three-occupancy" className="occupancy-option">
              <span className="occupancy-icon">
                <OccupancyIcon people={3} />
              </span>
              <span className="occupancy-label">3 Seater</span>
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
