
export default function Rooms() {
  return (
    <main className="rooms-page">

      <section className="rooms-hero">
        <h1>Our Rooms</h1>
        <p>
          Discover comfortable accommodation
          and enjoy a relaxing stay at Kamran Guest House.
        </p>
      </section>

      <section className="rooms-gallery">
        <div className="rooms-heading">
          <span>COMFORT & RELAXATION</span>
          <h2>Find Your Perfect Stay</h2>
          <p>
            Explore our welcoming rooms, thoughtfully
            arranged for your comfort and convenience.
          </p>
        </div>

        <div className="room-images">
          <img src="/DSC_8699.JPG" alt="Guest house room" />
          <img src="/DSC_8688.JPG" alt="Guest house room" />
          <img src="/DSC_8687.JPG" alt="Guest house room" />
          <img src="/DSC_8686%20(1).JPG" alt="Guest house room" />
        </div>

        <div className="rooms-description">
          <h3>Comfortable Rooms for Every Stay</h3>
          <p>
            We offer two room arrangements to suit your
            accommodation needs. Our three-seater arrangement
            includes one master bed, two single beds, one
            cupboard and two chairs. Our two-seater arrangement
            includes two single beds, one cupboard and two chairs.
          </p>
          <a href="/booking" className="book-button">
            Book Your Stay
          </a>
        </div>
      </section>

    </main>
  );
}
