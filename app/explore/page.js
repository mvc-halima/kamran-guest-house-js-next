
"use client";

import { useEffect, useRef, useState } from "react";

const videos = [
  {
    id: "exterior",
    title: "Exterior & Property View",
    category: "Exterior",
    description: "Explore the exterior and overall appearance of Kamran Guest House.",
    src: "/videos/exterior-view-compressed.mp4",
  },
  {
    id: "interior",
    title: "Interior Tour",
    category: "Interior",
    description: "Discover the welcoming interiors of our guest house.",
    src: "/videos/interior-tour-compressed.mp4",
  },
  {
    id: "room2",
    title: "2-Seater Room",
    category: "2-Seater",
    description: "Explore our comfortable two-seater accommodation.",
    src: "/videos/room-2-seater-compressed.mp4",
  },
  {
    id: "room3",
    title: "3-Seater Room",
    category: "3-Seater",
    description: "Discover our spacious three-seater accommodation.",
    src: "/videos/room-3-seater-compressed.mp4",
  },
  {
    id: "facilities",
    title: "Facilities Tour",
    category: "Facilities",
    description: "Take a look at the facilities available for our guests.",
    src: "/videos/facilities-tour-compressed.mp4",
  },
];

const categories = [
  { id: "Exterior", label: "Exterior", icon: "🏢" },
  { id: "Interior", label: "Interior", icon: "🛋️" },
  { id: "2-Seater", label: "2-Seater Rooms", icon: "🛏️" },
  { id: "3-Seater", label: "3-Seater Rooms", icon: "🛏️" },
  { id: "Facilities", label: "Facilities", icon: "✨" },
];

export default function ExplorePage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [heroIndex, setHeroIndex] = useState(0);
  const [selectedVideo, setSelectedVideo] = useState(null);

  const galleryRef = useRef(null);
  const playerRef = useRef(null);

  const heroVideos = [
    videos[0],
    videos[1],
    videos[4],
  ];

  const filteredVideos =
    activeCategory === "All"
      ? videos
      : videos.filter(
          (video) => video.category === activeCategory
        );

  // HERO SLIDESHOW
  useEffect(() => {
    const timer = setInterval(() => {
      setHeroIndex((current) => (current + 1) % heroVideos.length);
    }, 7000);

    return () => clearInterval(timer);
  }, []);

  // VIDEO MODAL SCROLL CONTROL
  useEffect(() => {
    document.body.style.overflow = selectedVideo ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [selectedVideo]);

  // ESCAPE TO CLOSE PLAYER
  useEffect(() => {
    function closeOnEscape(event) {
      if (event.key === "Escape") {
        setSelectedVideo(null);
      }
    }

    window.addEventListener("keydown", closeOnEscape);

    return () => {
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, []);

  function changeCategory(category) {
    setActiveCategory(category);

    setTimeout(() => {
      galleryRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 100);
  }

  function openFullscreen() {
    if (playerRef.current?.requestFullscreen) {
      playerRef.current.requestFullscreen();
    }
  }

  return (
    <main className="explore-page">

      {/* HERO SECTION */}

      <section className="explore-hero">

        <div className="hero-video-container">

          {heroVideos.map((video, index) => (
            <video
              key={video.id}
              className={`hero-video ${
                heroIndex === index ? "hero-video-active" : ""
              }`}
              src={video.src}
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              aria-hidden="true"
            />
          ))}

        </div>

        <div className="hero-overlay"></div>

        <div className="hero-content">

          <span className="hero-eyebrow">
            WELCOME TO KAMRAN GUEST HOUSE
          </span>

          <h1>Explore Every Corner</h1>

          <p>
            Discover our comfortable rooms, welcoming interiors,
            facilities and beautiful surroundings. Experience
            Kamran Guest House through a complete visual tour.
          </p>

          <button
            className="hero-button"
            onClick={() => changeCategory("All")}
          >
            Discover Our Property <span>→</span>
          </button>

          <div className="hero-indicators">
            {heroVideos.map((video, index) => (
              <button
                key={video.id}
                className={heroIndex === index ? "active" : ""}
                onClick={() => setHeroIndex(index)}
                aria-label={`Show video ${index + 1}`}
              />
            ))}
          </div>

        </div>
      </section>

      {/* INTRODUCTION */}

      <section className="explore-intro">

        <span className="section-label">
          DISCOVER OUR PROPERTY
        </span>

        <h2>Every Space Has a Story</h2>

        <p>
          From our welcoming interiors to comfortable guest
          rooms and available facilities, explore the spaces
          that make your stay special.
        </p>

      </section>

      {/* CATEGORY ICONS */}

      <section className="category-section">

        <div className="category-list">

          {categories.map((category) => (
            <button
              key={category.id}
              className={`category-item ${
                activeCategory === category.id ? "selected" : ""
              }`}
              onClick={() => changeCategory(category.id)}
            >
              <span className="category-icon">
                {category.icon}
              </span>

              <span>{category.label}</span>
            </button>
          ))}

        </div>

      </section>

      {/* VIDEO GALLERY */}

      <section
        className="explore-gallery"
        ref={galleryRef}
        id="explore-videos"
      >

        <div className="gallery-heading">

          <div>
            <span className="section-label">
              VISUAL PROPERTY TOUR
            </span>

            <h2>
              {activeCategory === "All"
                ? "Explore Our Spaces"
                : activeCategory === "2-Seater"
                ? "Our 2-Seater Rooms"
                : activeCategory === "3-Seater"
                ? "Our 3-Seater Rooms"
                : activeCategory === "Exterior"
                ? "Exterior & Property View"
                : activeCategory === "Interior"
                ? "Interior Tour"
                : "Our Facilities"}
            </h2>

            <p>
              Select a video to explore our property in detail.
            </p>
          </div>

          <button
            className="view-all-button"
            onClick={() => setActiveCategory("All")}
          >
            View All Videos →
          </button>

        </div>

        <div className="video-grid">

          {filteredVideos.map((video) => (

            <article className="video-card" key={video.id}>

              <button
                className="video-thumbnail"
                onClick={() => setSelectedVideo(video)}
                aria-label={`Play ${video.title}`}
              >

                <video
                  src={video.src}
                  muted
                  playsInline
                  preload="metadata"
                  className="card-video"
                />

                <span className="play-icon">▶</span>

                <span className="video-tag">
                  {video.category}
                </span>

              </button>

              <div className="video-details">

                <h3>{video.title}</h3>

                <p>{video.description}</p>

                <button
                  className="watch-button"
                  onClick={() => setSelectedVideo(video)}
                >
                  Watch Video <span>→</span>
                </button>

              </div>

            </article>

          ))}

        </div>

      </section>

      {/* HOSPITALITY SECTION */}

      <section className="hospitality-section">

        <span className="section-label">
          YOUR COMFORT IS OUR PRIORITY
        </span>

        <h2>Experience the Warmth of Our Hospitality</h2>

        <p>
          We look forward to welcoming you to Kamran Guest House,
          where comfortable accommodation and friendly hospitality
          come together.
        </p>

        <a href="/booking" className="booking-link">
          Book Your Stay →
        </a>

      </section>

      {/* FULL VIDEO PLAYER */}

      {selectedVideo && (

        <div
          className="video-modal"
          onClick={() => setSelectedVideo(null)}
          role="dialog"
          aria-modal="true"
          aria-label={selectedVideo.title}
        >

          <div
            className="modal-content"
            onClick={(event) => event.stopPropagation()}
          >

            <div className="modal-header">

              <div>
                <span>{selectedVideo.category}</span>
                <h3>{selectedVideo.title}</h3>
              </div>

              <button
                className="close-modal"
                onClick={() => setSelectedVideo(null)}
                aria-label="Close video"
              >
                ×
              </button>

            </div>

            <video
              ref={playerRef}
              key={selectedVideo.src}
              src={selectedVideo.src}
              controls
              autoPlay
              playsInline
              preload="auto"
              className="full-video"
            />

            <div className="modal-footer">

              <p>{selectedVideo.description}</p>

              <button
                className="fullscreen-button"
                onClick={openFullscreen}
              >
                ⛶ Full Screen
              </button>

            </div>

          </div>

        </div>

      )}

      {/* PAGE STYLING */}

      <style jsx global>{`

        .explore-page {
          width: 100%;
          overflow: hidden;
          background: #f8f5ef;
          color: #202723;
          font-family: 'DM Sans', sans-serif;
        }

        .explore-page button {
          font-family: inherit;
        }

        /* HERO */

        .explore-hero {
          position: relative;
          isolation: isolate;
          height: 620px;
          min-height: 480px;
          overflow: hidden;
          background: #2d6494;
        }

        .hero-video-container {
          position: absolute;
          inset: 0;
          z-index: -2;
          background: #2d6494;
        }

        .hero-video {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          opacity: 0;
          transition: opacity 1.5s ease;
        }

        .hero-video-active {
          opacity: 1;
        }

        .hero-overlay {
          position: absolute;
          inset: 0;
          z-index: -1;
          background: linear-gradient(
            90deg,
            rgba(25,47,61,.72),
            rgba(25,47,61,.30)
          );
        }

        .hero-content {
          position: relative;
          z-index: 1;
          max-width: 1150px;
          height: 100%;
          margin: auto;
          padding: 0 7%;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: flex-start;
        }

        .hero-eyebrow {
          color: #e4c28b;
          font-size: 13px;
          font-weight: 700;
          letter-spacing: 3px;
          margin-bottom: 18px;
        }

        .hero-content h1 {
          color: #fff;
          font-family: 'Playfair Display', serif;
          font-size: clamp(42px, 6vw, 76px);
          line-height: 1.15;
          margin: 0 0 20px;
        }

        .hero-content p {
          max-width: 610px;
          color: #fff;
          font-size: 17px;
          line-height: 1.8;
          margin: 0 0 30px;
        }

        .hero-button {
          display: flex;
          align-items: center;
          gap: 15px;
          padding: 15px 27px;
          border: 1px solid rgba(255,255,255,.5);
          border-radius: 5px;
          background: rgba(45,100,148,.75);
          color: white;
          cursor: pointer;
          transition: .3s;
        }

        .hero-button:hover {
          background: #2d6494;
          transform: translateY(-3px);
        }

        .hero-indicators {
          display: flex;
          gap: 9px;
          margin-top: 40px;
        }

        .hero-indicators button {
          width: 27px;
          height: 5px;
          border: 0;
          border-radius: 10px;
          background: rgba(255,255,255,.5);
          cursor: pointer;
        }

        .hero-indicators button.active {
          width: 48px;
          background: #c49a5a;
        }

        /* INTRO */

        .explore-intro {
          max-width: 850px;
          margin: auto;
          padding: 85px 25px 40px;
          text-align: center;
        }

        .section-label {
          color: #2d6494;
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 2.5px;
        }

        .explore-intro h2,
        .gallery-heading h2,
        .hospitality-section h2 {
          color: #202723;
          font-family: 'Playfair Display', serif;
          font-size: clamp(29px,4vw,43px);
          margin: 13px 0;
        }

        .explore-intro p,
        .gallery-heading p,
        .hospitality-section p {
          color: #626b69;
          font-size: 15px;
          line-height: 1.8;
        }

        /* CATEGORY ICONS */

        .category-section {
          max-width: 1050px;
          margin: 30px auto 75px;
          padding: 0 20px;
        }

        .category-list {
          display: grid;
          grid-template-columns: repeat(5,minmax(0,1fr));
          gap: 18px;
        }

        .category-item {
          min-height: 125px;
          padding: 17px 8px;
          border: 1px solid #e8e3d9;
          border-radius: 12px;
          background: #fff;
          color: #202723;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 12px;
          cursor: pointer;
          transition: .3s;
        }

        .category-item:hover,
        .category-item.selected {
          border-color: #2d6494;
          background: rgba(45,100,148,.09);
          transform: translateY(-5px);
          box-shadow: 0 9px 25px rgba(45,100,148,.10);
        }

        .category-icon {
          width: 52px;
          height: 52px;
          border-radius: 50%;
          background: rgba(45,100,148,.10);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 25px;
        }

        .category-item > span:last-child {
          font-size: 13px;
          font-weight: 600;
        }

        /* GALLERY */

        .explore-gallery {
          max-width: 1180px;
          margin: auto;
          padding: 20px 25px 95px;
          scroll-margin-top: 30px;
        }

        .gallery-heading {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 20px;
          margin-bottom: 32px;
        }

        .gallery-heading h2 {
          margin-bottom: 7px;
        }

        .gallery-heading p {
          margin: 0;
        }

        .view-all-button {
          border: 0;
          background: transparent;
          color: #2d6494;
          font-weight: 700;
          cursor: pointer;
          padding: 10px 0;
          white-space: nowrap;
        }

        .video-grid {
          display: grid;
          grid-template-columns: repeat(2,minmax(0,1fr));
          gap: 28px;
        }

        .video-card {
          min-width: 0;
          overflow: hidden;
          border-radius: 12px;
          background: #fff;
          box-shadow: 0 7px 25px rgba(32,39,35,.07);
          transition: .3s;
        }

        .video-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 12px 30px rgba(32,39,35,.12);
        }

        .video-thumbnail {
          position: relative;
          display: block;
          width: 100%;
          height: 290px;
          padding: 0;
          overflow: hidden;
          border: 0;
          background: #e6e3dd;
          cursor: pointer;
        }

        .card-video {
          width: 100%;
          height: 100%;
          display: block;
          object-fit: cover;
        }

        .play-icon {
          position: absolute;
          top: 50%;
          left: 50%;
          width: 65px;
          height: 65px;
          border-radius: 50%;
          transform: translate(-50%,-50%);
          background: rgba(45,100,148,.90);
          color: white;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 23px;
          padding-left: 4px;
        }

        .video-tag {
          position: absolute;
          left: 16px;
          bottom: 15px;
          padding: 7px 13px;
          border-radius: 30px;
          background: rgba(32,39,35,.78);
          color: white;
          font-size: 11px;
          font-weight: 600;
        }

        .video-details {
          padding: 22px 24px 25px;
        }

        .video-details h3 {
          margin: 0 0 9px;
          color: #202723;
          font-family: 'Playfair Display', serif;
          font-size: 23px;
        }

        .video-details p {
          margin: 0 0 18px;
          color: #737b77;
          font-size: 13px;
          line-height: 1.7;
        }

        .watch-button {
          border: 0;
          padding: 0;
          background: transparent;
          color: #2d6494;
          font-weight: 700;
          cursor: pointer;
        }

        .watch-button span {
          margin-left: 7px;
        }

        /* HOSPITALITY */

        .hospitality-section {
          padding: 75px 25px;
          text-align: center;
          background: rgba(45,100,148,.09);
        }

        .hospitality-section h2 {
          max-width: 750px;
          margin: 15px auto;
        }

        .hospitality-section p {
          max-width: 650px;
          margin: 0 auto 27px;
        }

        .booking-link {
          display: inline-block;
          padding: 14px 27px;
          border-radius: 5px;
          background: rgba(45,100,148,.75);
          color: white;
          text-decoration: none;
          font-weight: 600;
          transition: .3s;
        }

        .booking-link:hover {
          background: #2d6494;
          transform: translateY(-3px);
        }

        /* VIDEO PLAYER */

        .video-modal {
          position: fixed;
          inset: 0;
          z-index: 99999;
          padding: 25px;
          background: rgba(18,25,29,.94);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .modal-content {
          width: 100%;
          max-width: 1050px;
          overflow: hidden;
          border-radius: 12px;
          background: #f8f5ef;
          box-shadow: 0 15px 60px rgba(0,0,0,.4);
        }

        .modal-header {
          padding: 17px 23px;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .modal-header span {
          color: #2d6494;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 1px;
        }

        .modal-header h3 {
          margin: 5px 0 0;
          color: #202723;
          font-family: 'Playfair Display',serif;
          font-size: 22px;
        }

        .close-modal {
          width: 40px;
          height: 40px;
          border: 0;
          border-radius: 50%;
          background: rgba(45,100,148,.12);
          color: #202723;
          font-size: 29px;
          cursor: pointer;
        }

        .full-video {
          display: block;
          width: 100%;
          max-height: 72vh;
          background: #151515;
          object-fit: contain;
        }

        .modal-footer {
          padding: 13px 23px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 15px;
        }

        .modal-footer p {
          color: #626b69;
          font-size: 13px;
        }

        .fullscreen-button {
          padding: 10px 15px;
          border: 0;
          border-radius: 5px;
          background: #2d6494;
          color: white;
          cursor: pointer;
          white-space: nowrap;
        }

        /* TABLET */

        @media(max-width:768px) {
          .explore-hero {
            height: 520px;
            min-height: 450px;
          }

          .hero-content {
            padding: 0 25px;
          }

          .category-list {
            grid-template-columns: repeat(3,minmax(0,1fr));
            gap: 12px;
          }

          .video-thumbnail {
            height: 230px;
          }

          .gallery-heading {
            align-items: flex-start;
            flex-direction: column;
          }
        }

        /* MOBILE */

        @media(max-width:520px) {
          .explore-hero {
            height: 490px;
            min-height: 430px;
          }

          .hero-content h1 {
            font-size: 40px;
          }

          .hero-content p {
            font-size: 14px;
          }

          .hero-eyebrow {
            font-size: 10px;
            letter-spacing: 2px;
          }

          .explore-intro {
            padding: 60px 20px 25px;
          }

          .category-section {
            margin-bottom: 50px;
            padding: 0 14px;
          }

          .category-list {
            grid-template-columns: repeat(3,minmax(0,1fr));
            gap: 9px;
          }

          .category-item {
            min-height: 105px;
            padding: 12px 4px;
          }

          .category-icon {
            width: 43px;
            height: 43px;
            font-size: 21px;
          }

          .category-item > span:last-child {
            font-size: 10px;
          }

          .explore-gallery {
            padding: 15px 15px 65px;
          }

          .video-grid {
            grid-template-columns: 1fr;
            gap: 20px;
          }

          .video-thumbnail {
            height: 240px;
          }

          .video-details {
            padding: 18px;
          }

          .video-modal {
            padding: 12px;
          }

          .modal-footer {
            align-items: flex-start;
            flex-direction: column;
          }
        }

        @media(prefers-reduced-motion: reduce) {
          .hero-video {
            transition: none;
          }

          .explore-page * {
            scroll-behavior: auto !important;
          }
        }

      `}</style>

    </main>
  );
}
