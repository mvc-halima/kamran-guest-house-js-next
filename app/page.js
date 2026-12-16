
export default function Home() {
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
            src="/JPG1.jpg"
            alt="Kamran Guest House room"
          />

          <img
            className="hero-slide slide-two"
            src="/JPG2.jpg"
            alt="Kamran Guest House interior"
          />

          <img
            className="hero-slide slide-three"
            src="/JPG3.jpg"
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

      {/* ROOMS SECTION - PHOTOGRAPHS ONLY */}
      <section className="rooms" id="rooms">
        <p className="section-label">OUR ACCOMMODATION</p>

        <h2>Explore Our Rooms</h2>

        <p>
          Take a look at our comfortable rooms and beautiful interiors.
        </p>

        <div className="room-photo-grid">
          <img
            src="/JPG1.jpg"
            alt="Kamran Guest House room 1"
          />

          <img
            src="/JPG2.jpg"
            alt="Kamran Guest House room 2"
          />

          <img
            src="/JPG3.jpg"
            alt="Kamran Guest House room 3"
          />
        </div>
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
            src="/JPG1.jpg"
            alt="Kamran Guest House photograph 1"
          />

          <img
            src="/JPG2.jpg"
            alt="Kamran Guest House photograph 2"
          />

          <img
            src="/JPG3.jpg"
            alt="Kamran Guest House photograph 3"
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
