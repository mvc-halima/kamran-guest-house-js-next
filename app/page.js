
"use client";

import { useState } from "react";

export default function Home() {
  const [selectedRoomImage, setSelectedRoomImage] = useState(null);

  return (
    <>
      {/* HEADER */}
      <header className="header">
        <a href="#home" className="logo">
          KAMRAN GUEST HOUSE
        </a>

        <nav>
          <a href="#home">Home</a>
          <a href="#about">About Us</a>
          <a href="#rooms">Our Rooms</a>
          <a href="#gallery">Gallery</a>
          <a href="#contact">Contact</a>
        </nav>

        <a href="/booking" className="book-button">
          Book Your Stay
        </a>
      </header>

      {/* HERO SECTION */}
      <section className="hero" id="home">
        <div className="hero-slideshow">
          <img
            className="hero-slide slide-one"
            src="/DSC_8685.JPG"
            alt="Kamran Guest House room"
          />

          <img
            className="hero-slide slide-two"
            src="/DSC_8700.JPG"
            alt="Kamran Guest House interior"
          />

          <img
            className="hero-slide slide-three"
            src="/DSC_8708.JPG"
            alt="Kamran Guest House accommodation"
          />
        </div>

        <div className="hero-content">
          <h1>
            Experience Comfort <br />& Hospitality
          </h1>

          <p>
            Enjoy a comfortable and relaxing stay in the heart of Mirpur, AJK.
          </p>

          <a href="#rooms" className="book-button">
            Explore Our Rooms
          </a>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section className="about" id="about">
        <p className="section-label">ABOUT US</p>

        <h2>Welcome to Kamran Guest House</h2>

        <p>
          Experience comfort, convenience and warm hospitality at Kamran
          Guest House in Mirpur, Azad Kashmir.
        </p>

        <p>
          Our aim is to provide guests with a relaxing environment and a
          comfortable accommodation experience.
        </p>

        <a href="#rooms">Discover Our Rooms</a>
      </section>

      {/* ROOMS SECTION */}
      <section id="rooms" className="rooms-section">
        <div className="section-heading">
          <h2>Our Rooms</h2>
          <p>Comfortable rooms for a relaxing stay.</p>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
            gap: "20px",
            marginTop: "30px",
          }}
        >
          {[
            "/DSC_8699.JPG",
            "/DSC_8688.JPG",
            "/DSC_8687.JPG",
            "/DSC_8686%20(1).JPG",
          ].map((image, index) => (
            <button
              key={image}
              type="button"
              onClick={() => setSelectedRoomImage(image)}
              aria-label={`View room picture ${index + 1}`}
              style={{
                border: "none",
                padding: 0,
                background: "none",
                cursor: "pointer",
                width: "100%",
              }}
            >
              <img
                src={image}
                alt={`Kamran Guest House room ${index + 1}`}
                style={{
                  width: "100%",
                  height: "260px",
                  objectFit: "cover",
                  borderRadius: "10px",
                  display: "block",
                }}
              />
            </button>
          ))}
        </div>

        <div
          style={{
            maxWidth: "850px",
            margin: "30px auto",
            textAlign: "center",
            lineHeight: "1.9",
          }}
        >
          <p>
            Our 3-seater rooms feature one master bed, two single beds,
            one cupboard and two chairs. Our 2-seater rooms include
            two single beds, one cupboard and two chairs.
          </p>
        </div>

        <div style={{ textAlign: "center", marginTop: "20px" }}>
          <a href="/booking" className="btn">
            Book Now
          </a>
        </div>

        {/* FULL-SIZE ROOM IMAGE */}
        {selectedRoomImage && (
          <div
            onClick={() => setSelectedRoomImage(null)}
            style={{
              position: "fixed",
              inset: 0,
              background: "rgba(0, 0, 0, 0.9)",
              zIndex: 9999,
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              padding: "25px",
            }}
          >
            <button
              type="button"
              onClick={() => setSelectedRoomImage(null)}
              aria-label="Close image"
              style={{
                position: "absolute",
                top: "20px",
                right: "25px",
                background: "white",
                border: "none",
                borderRadius: "50%",
                width: "42px",
                height: "42px",
                fontSize: "26px",
                cursor: "pointer",
              }}
            >
              ×
            </button>

            <img
              src={selectedRoomImage}
              alt="Full-size Kamran Guest House room"
              onClick={(event) => event.stopPropagation()}
              style={{
                maxWidth: "95%",
                maxHeight: "90vh",
                objectFit: "contain",
                borderRadius: "8px",
              }}
            />
          </div>
        )}
      </section>

      {/* FACILITIES SECTION */}
      <section className="facilities">
        <p className="section-label">WHAT WE OFFER</p>

        <h2>Our Facilities</h2>

        <p>Everything you need for a comfortable stay.</p>

        <div className="facility-list">
          <div>
            <h3>Free Wi-Fi</h3>
            <p>Stay connected throughout your visit.</p>
          </div>

          <div>
            <h3>Parking</h3>
            <p>Convenient parking for guests.</p>
          </div>

          <div>
            <h3>Air Conditioning</h3>
            <p>Relax in a comfortable environment.</p>
          </div>

          <div>
            <h3>Room Service</h3>
            <p>Enjoy convenient service during your stay.</p>
          </div>

          <div>
            <h3>Security</h3>
            <p>A welcoming and secure environment.</p>
          </div>

          <div>
            <h3>Smart Entertainment</h3>
            <p>Enjoy entertainment in your room.</p>
          </div>
        </div>
      </section>

      {/* GALLERY SECTION */}
      <section className="gallery" id="gallery">
        <p className="section-label">EXPLORE OUR PROPERTY</p>

        <h2>Our Gallery</h2>

        <p>Take a look at the comfort and experience we offer.</p>

        <div className="gallery-list">
          <img
            src="https://images.unsplash.com/photo-1566073771259-6a8506099945"
            alt="Hotel Exterior"
          />

          <img
            src="https://images.unsplash.com/photo-1611892440504-42a792e24d32"
            alt="Guest Room"
          />

          <img
            src="https://images.unsplash.com/photo-1571896349842-33c89424de2d"
            alt="Swimming Pool"
          />

          <img
            src="https://images.unsplash.com/photo-1590490360182-c33d57733427"
            alt="Luxury Bedroom"
          />

          <img
            src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0"
            alt="Interior"
          />

          <img
            src="https://images.unsplash.com/photo-1601918774946-25832a4be0d6"
            alt="Hotel Interior"
          />
        </div>
      </section>

      {/* FOOTER */}
      <footer id="contact">
        <div>
          <h3>KAMRAN GUEST HOUSE</h3>

          <p>
            Experience comfort, hospitality and relaxation in the heart
            of Mirpur, AJK.
          </p>
        </div>

        <div>
          <h3>Quick Links</h3>

          <a href="#home">Home</a>
          <a href="#rooms">Our Rooms</a>
          <a href="#about">About Us</a>
          <a href="#gallery">Gallery</a>
        </div>

        <div>
          <h3>Contact Us</h3>

          <p>Mirpur, Azad Kashmir, Pakistan</p>
          <p>Contact: Add your phone number</p>
          <p>Email: Add your email</p>
        </div>

        <p className="copyright">
          © 2026 Kamran Guest House. All Rights Reserved.
        </p>
      </footer>
    </>
  );
}
