
export default function Rooms() {
  return (
    <main className="rooms-page">

      {/* ROOMS HERO */}
      <section className="rooms-hero">
        <span>COMFORT & HOSPITALITY</span>
        <h1>Our Rooms</h1>
        <p>
          Find the perfect space for your stay at
          Kamran Guest House.
        </p>
      </section>

      {/* 2-SEATER ROOM */}
      <section className="room-type-section">
        <div className="room-type-heading">
          <span>COMFORTABLE ACCOMMODATION</span>
          <h2>2-Seater Room</h2>
          <p>
            A comfortable and welcoming room, thoughtfully
            arranged for two guests.
          </p>
        </div>

        <div className="room-pair">
          <img src="/DSC_8699.JPG" alt="2-seater room at Kamran Guest House" />
          <img src="/DSC_8688.JPG" alt="Interior of 2-seater room" />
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
            A spacious accommodation option with a master bed
            and two single beds, ideal for a comfortable group stay.
          </p>
        </div>

        <div className="room-pair">
          <img src="/DSC_8687.JPG" alt="3-seater room at Kamran Guest House" />
          <img src="/DSC_8686%20(1).JPG" alt="Interior of 3-seater room" />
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
          Choose your room and enjoy a comfortable stay
          at Kamran Guest House.
        </p>
        <a href="/booking" className="book-button">
          Book Your Stay
        </a>
      </section>

    </main>
  );
}
