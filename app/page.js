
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
<footer id="contact" className="site-footer">

  <div className="footer-container">

    {/* ABOUT */}
    <div className="footer-column footer-about">
      <h3>KAMRAN GUEST HOUSE</h3>

      <p>
        Experience comfort, hospitality and relaxation
        in the heart of Mirpur, AJK.
      </p>

      <div className="footer-socials">
        <a
          href="https://www.instagram.com/kamranguesthousemirpur/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Instagram"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <rect x="3" y="3" width="18" height="18" rx="5" />
            <circle cx="12" cy="12" r="4" />
            <circle cx="17.5" cy="6.5" r="1" />
          </svg>
        </a>

        <a href="mailto:book@kamranguesthouse.com" aria-label="Email">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <rect x="3" y="5" width="18" height="14" rx="2" />
            <path d="m3 7 9 7 9-7" />
          </svg>
        </a>

        <a
          href="https://wa.me/923192181797"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="WhatsApp"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M20 11.5a8.5 8.5 0 0 1-12.6 7.4L3 20l1.2-4.2A8.5 8.5 0 1 1 20 11.5Z" />
            <path d="M8.5 8.5c.5 3 2 4.5 5 5.5l1-1.2 2 1c-.3 1.5-1.5 2.2-3 2-3.5-.8-6.5-3.8-7-6.5-.2-1.5.5-2.5 2-2.8l1 2-1 1Z" />
          </svg>
        </a>
      </div>
    </div>

    {/* QUICK LINKS */}
    <div className="footer-column">
      <h3>Quick Links</h3>

      <a href="#home">Home</a>
      <a href="/rooms">Our Rooms</a>
      <a href="#about">About Us</a>
      <a href="/explore">Explore Every Corner</a>
      <a href="#facilities">Facilities</a>
    </div>

    {/* CONTACT */}
    <div className="footer-column footer-contact">
      <h3>Contact Us</h3>

      <p>
        <span>📍</span>
        Mirpur, Azad Kashmir, Pakistan
      </p>

      <a href="tel:+923192181797">
        <span>☎</span>
        +92 319 2181797
      </a>

      <a href="mailto:book@kamranguesthouse.com">
        <span>✉</span>
        book@kamranguesthouse.com
      </a>

      <a
        href="https://wa.me/923192181797"
        target="_blank"
        rel="noopener noreferrer"
      >
        <span>💬</span>
        WhatsApp Us
      </a>
    </div>

  </div>

  <div className="footer-bottom">
    <p>© 2027 Kamran Guest House. All Rights Reserved.</p>
  </div>

</footer>
