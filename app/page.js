
export default function Home() {
  return (
    <>
      {/* HEADER */}
      <header className="header">
        <a href="/" className="logo">
          KAMRAN GUEST HOUSE
        </a>

        <nav>
          <a href="#home">Home</a>
          <a href="#about">About Us</a>
          <a href="/rooms">Our Rooms</a>
          <a href="/explore">Explore Every Corner</a>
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
            src="/DSC_8685 .webp"
            alt="Kamran Guest House room"
          />

          <img
            className="hero-slide slide-two"
            src="/DSC_8700 .webp"
            alt="Kamran Guest House interior"
          />

          <img
            className="hero-slide slide-three"
            src="/DSC_8708.webp"
            alt="Kamran Guest House accommodation"
          />
        </div>

        <div className="hero-content">
          <h1>
            Experience Comfort <br />
            & Hospitality
          </h1>

          <p>
            Enjoy a comfortable and relaxing stay in the heart
            of Mirpur, AJK.
          </p>

          <a href="/rooms" className="book-button">
            Explore Our Rooms
          </a>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section
        className="about about-professional"
        id="about"
      >
        <div className="about-container">

          {/* RECEPTION IMAGE */}
          <div className="about-image">
            <img
              src="/490564756_2872966406218396_7503601381627095794_n.jpg"
              alt="Kamran Guest House reception"
            />
          </div>

          {/* ABOUT INFORMATION */}
          <div className="about-content">
            <span className="about-label">
              WELCOME TO KAMRAN GUEST HOUSE
            </span>

            <h2>A Warm Welcome Awaits You</h2>

            <h4>COMFORT · CARE · HOSPITALITY</h4>

            <p>
              Welcome to Kamran Guest House, where comfort,
              convenience and warm hospitality come together.
            </p>

            <p>
              Located in Mirpur, Azad Kashmir, Kamran Guest House
              offers a welcoming environment for guests seeking
              a comfortable and relaxing stay. We aim to provide
              a pleasant accommodation experience with attention
              to guest comfort and convenience.
            </p>

            <p>
              Our focus is to make every visit welcoming,
              comfortable and memorable.
            </p>

            <a href="/rooms" className="about-button">
              Explore Our Rooms →
            </a>
          </div>
        </div>

        {/* GUEST HOUSE HIGHLIGHTS */}
        <div className="about-highlights">

          <div className="about-highlight">
            <span>🛏️</span>
            <p>Comfortable Rooms</p>
          </div>

          <div className="about-highlight">
            <span>♧</span>
            <p>Guest Hospitality</p>
          </div>

          <div className="about-highlight">
            <span>🛡️</span>
            <p>Safe & Secure</p>
          </div>

          <div className="about-highlight">
            <span>📍</span>
            <p>Mirpur Location</p>
          </div>

        </div>
      </section>

      {/* FACILITIES SECTION */}
      <section
        className="facilities facilities-professional"
        id="facilities"
      >
        <div className="facilities-heading">
          <span>COMFORT & CONVENIENCE</span>

          <h2>Facilities & Services</h2>

          <p>
            Everything you need for a comfortable and relaxing stay
            at Kamran Guest House.
          </p>
        </div>

        <div className="facility-list">

          <div className="facility-card">
            <div className="facility-icon">📶</div>
            <h3>Free Wi-Fi</h3>
            <p>Stay connected throughout your visit.</p>
          </div>

          <div className="facility-card">
            <div className="facility-icon">🚗</div>
            <h3>Parking</h3>
            <p>Convenient parking for our guests.</p>
          </div>

          <div className="facility-card">
            <div className="facility-icon">❄️</div>
            <h3>Air Conditioning</h3>
            <p>Relax in a comfortable indoor environment.</p>
          </div>

          <div className="facility-card">
            <div className="facility-icon">🛎️</div>
            <h3>Room Service</h3>
            <p>Enjoy convenient service during your stay.</p>
          </div>

          <div className="facility-card">
            <div className="facility-icon">🛡️</div>
            <h3>Security</h3>
            <p>A welcoming and secure environment.</p>
          </div>

          <div className="facility-card">
            <div className="facility-icon">📺</div>
            <h3>Smart Entertainment</h3>
            <p>Enjoy entertainment in your room.</p>
          </div>

        </div>
      </section>

      {/* FOOTER */}
      <footer id="contact">

        <div>
          <h3>KAMRAN GUEST HOUSE</h3>

          <p>
            Experience comfort, hospitality and relaxation
            in the heart of Mirpur, AJK.
          </p>
        </div>

        <div>
          <h3>Quick Links</h3>

          <a href="#home">Home</a>
          <a href="/rooms">Our Rooms</a>
          <a href="#about">About Us</a>
          <a href="/explore">Explore Every Corner</a>
          <a href="#facilities">Facilities</a>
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
