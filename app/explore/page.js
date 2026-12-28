
"use client";

import { useEffect, useRef, useState } from "react";

const videos = [
  {
    id: 1,
    title: "Exterior View",
    category: "Exterior",
    description: "Discover the exterior and surroundings of Kamran Guest House.",
    src: "/exterior-view-compressed.mp4",
    icon: "🏢",
  },
  {
    id: 2,
    title: "Interior Tour",
    category: "Interior",
    description: "Explore the welcoming interiors of our guest house.",
    src: "/interior-tour-compressed.mp4",
    icon: "🛋️",
  },
  {
    id: 3,
    title: "2-Seater Rooms",
    category: "2-Seater Rooms",
    description: "Take a closer look at our comfortable two-seater rooms.",
    src: "/room-2-seater-compressed.mp4",
    icon: "🛏️",
  },
  {
    id: 4,
    title: "3-Seater Rooms",
    category: "3-Seater Rooms",
    description: "Explore our spacious three-seater accommodation.",
    src: "/room-3-seater-compressed.mp4",
    icon: "🛌",
  },
  {
    id: 5,
    title: "Facilities Tour",
    category: "Facilities",
    description: "Discover the facilities and services available to our guests.",
    src: "/facilities-tour-compressed (2).mp4",
    icon: "✨",
  },
];

const categories = [
  { name: "Exterior", icon: "🏢" },
  { name: "Interior", icon: "🛋️" },
  { name: "2-Seater Rooms", icon: "🛏️" },
  { name: "3-Seater Rooms", icon: "🛌" },
  { name: "Facilities", icon: "✨" },
];

const heroVideos = [
  videos[0],
  videos[1],
  videos[4],
];

export default function ExplorePage() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedVideo, setSelectedVideo] = useState(null);

  const heroRefs = useRef([]);

  // Automatically change hero videos
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSlide((previous) => (previous + 1) % heroVideos.length);
    }, 7000);

    return () => clearInterval(interval);
  }, []);

  // Play only a short section of the active hero video
  useEffect(() => {
    heroRefs.current.forEach((video, index) => {
      if (!video) return;

      if (index === activeSlide) {
        if (video.currentTime >= 6.5) {
          video.currentTime = 0;
        }

        video.play().catch(() => {});
      } else {
        video.pause();
      }
    });
  }, [activeSlide]);

  // Repeat the short hero video section
  const handleHeroTimeUpdate = (video) => {
    if (video.currentTime >= 6.5) {
      video.currentTime = 0;
      video.play().catch(() => {});
    }
  };

  // Close video popup with Escape key
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setSelectedVideo(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const filteredVideos =
    activeCategory === "All"
      ? videos
      : videos.filter(
          (video) => video.category === activeCategory
        );

  return (
    <main className="explore-page">

      {/* HERO SECTION */}

      <section className="explore-hero">

        <div className="explore-hero-videos">
          {heroVideos.map((video, index) => (
            <video
              key={video.id}
              ref={(element) => {
                heroRefs.current[index] = element;
              }}
              className={`explore-hero-video ${
                activeSlide === index ? "active" : ""
              }`}
              src={video.src}
              muted
              autoPlay={index === 0}
              playsInline
              preload="auto"
              onTimeUpdate={(event) =>
                handleHeroTimeUpdate(event.currentTarget)
              }
            />
          ))}
        </div>

        <div className="explore-hero-overlay"></div>

        <div className="explore-hero-content">
          <span className="explore-eyebrow">
            EXPERIENCE KAMRAN GUEST HOUSE
          </span>

          <h1>
            Explore Every
            <span> Corner</span>
          </h1>

          <p>
            Discover our rooms, interiors, facilities and
            surroundings through a closer look at our property.
          </p>

          <a href="#explore-gallery" className="explore-hero-button">
            Discover Our Property
          </a>
        </div>

        <div className="hero-slide-indicators">
          {heroVideos.map((video, index) => (
            <button
              key={video.id}
              className={activeSlide === index ? "selected" : ""}
              onClick={() => setActiveSlide(index)}
              aria-label={`Show ${video.title}`}
            />
          ))}
        </div>

      </section>

      {/* INTRODUCTION */}

      <section className="explore-intro">
        <span className="section-label">TAKE A CLOSER LOOK</span>

        <h2>Every Space Has a Story</h2>

        <p>
          From comfortable rooms to welcoming spaces, explore
          everything that makes Kamran Guest House a pleasant
          place to stay.
        </p>
      </section>

      {/* CATEGORY ICONS */}

      <section className="explore-categories">

        <button
          className={`category-item ${
            activeCategory === "All" ? "active" : ""
          }`}
          onClick={() => setActiveCategory("All")}
        >
          <span className="category-icon">✦</span>
          <span>All Videos</span>
        </button>

        {categories.map((category) => (
          <button
            key={category.name}
            className={`category-item ${
              activeCategory === category.name ? "active" : ""
            }`}
            onClick={() => {
              setActiveCategory(category.name);

              document
                .getElementById("explore-gallery")
                ?.scrollIntoView({ behavior: "smooth" });
            }}
          >
            <span className="category-icon">
              {category.icon}
            </span>

            <span>{category.name}</span>
          </button>
        ))}

      </section>

      {/* VIDEO GALLERY */}

      <section className="explore-gallery" id="explore-gallery">

        <div className="gallery-heading">
          <span className="section-label">EXPLORE OUR PROPERTY</span>

          <h2>
            {activeCategory === "All"
              ? "Discover Every Corner"
              : activeCategory}
          </h2>

          <p>
            Select a video to enjoy a closer view of our guest house.
          </p>
        </div>

        <div className="explore-video-grid">

          {filteredVideos.map((video) => (
            <article className="explore-video-card" key={video.id}>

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
                />

                <span className="video-play-button">▶</span>
              </button>

              <div className="video-card-content">
                <span className="video-card-category">
                  {video.icon} {video.category}
                </span>

                <h3>{video.title}</h3>

                <p>{video.description}</p>

                <button
                  className="watch-video-button"
                  onClick={() => setSelectedVideo(video)}
                >
                  Watch Video <span>→</span>
                </button>
              </div>

            </article>
          ))}

        </div>

      </section>

      {/* BOOKING SECTION */}

      <section className="explore-cta">
        <span className="section-label">YOUR STAY STARTS HERE</span>

        <h2>Experience Our Hospitality</h2>

        <p>
          We look forward to welcoming you to Kamran Guest House.
          Book your stay and enjoy a comfortable experience.
        </p>

        <a href="/booking" className="explore-cta-button">
          Book Your Stay
        </a>
      </section>

      {/* FULL VIDEO POPUP */}

      {selectedVideo && (
        <div
          className="video-modal"
          onClick={() => setSelectedVideo(null)}
        >
          <div
            className="video-modal-content"
            onClick={(event) => event.stopPropagation()}
          >

            <button
              className="video-modal-close"
              onClick={() => setSelectedVideo(null)}
              aria-label="Close video"
            >
              ×
            </button>

            <video
              key={selectedVideo.id}
              src={selectedVideo.src}
              controls
              autoPlay
              playsInline
              className="full-video-player"
            />

            <h3>{selectedVideo.title}</h3>

            <p>{selectedVideo.description}</p>

          </div>
        </div>
      )}

      {/* PAGE STYLES */}

      <style jsx global>{`

        .explore-page {
          background: #f8f5ef;
          color: #202723;
          overflow: hidden;
          font-family: 'DM Sans', sans-serif;
        }

        .explore-hero {
          position: relative;
          height: 610px;
          min-height: 500px;
          overflow: hidden;
          isolation: isolate;
          background: #2d6494;
        }

        .explore-hero-videos {
          position: absolute;
          inset: 0;
          z-index: -2;
          background: #2d6494;
        }

        .explore-hero-video {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          opacity: 0;
          transition: opacity 1.5s ease-in-out;
        }

        .explore-hero-video.active {
          opacity: 1;
        }

        .explore-hero-overlay {
          position: absolute;
          inset: 0;
          z-index: -1;
          background: linear-gradient(
            90deg,
            rgba(20, 45, 62, 0.76),
            rgba(20, 45, 62, 0.42),
            rgba(20, 45, 62, 0.20)
          );
        }

        .explore-hero-content {
          position: relative;
          z-index: 1;
          max-width: 850px;
          padding: 155px 8% 110px;
          color: white;
        }

        .explore-eyebrow,
        .section-label {
          display: block;
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 3px;
          color: #c49a5a;
          margin-bottom: 18px;
        }

        .explore-hero-content h1 {
          font-family: 'Playfair Display', serif;
          font-size: clamp(44px, 6vw, 76px);
          line-height: 1.12;
          margin: 0 0 22px;
          font-weight: 600;
        }

        .explore-hero-content h1 span {
          color: #e6c28b;
        }

        .explore-hero-content p {
          max-width: 590px;
          font-size: 17px;
          line-height: 1.8;
          margin-bottom: 30px;
        }

        .explore-hero-button,
        .explore-cta-button {
          display: inline-block;
          background: rgba(45, 100, 148, 0.85);
          color: white;
          text-decoration: none;
          padding: 15px 28px;
          border-radius: 5px;
          font-size: 14px;
          font-weight: 600;
          transition: 0.3s;
        }

        .explore-hero-button:hover,
        .explore-cta-button:hover {
          background: #c49a5a;
          transform: translateY(-2px);
        }

        .hero-slide-indicators {
          position: absolute;
          bottom: 28px;
          left: 8%;
          display: flex;
          gap: 10px;
          z-index: 2;
        }

        .hero-slide-indicators button {
          width: 28px;
          height: 5px;
          border: 0;
          border-radius: 5px;
          background: rgba(255,255,255,0.45);
          cursor: pointer;
          transition: 0.3s;
        }

        .hero-slide-indicators button.selected {
          width: 48px;
          background: #c49a5a;
        }

        .explore-intro {
          text-align: center;
          max-width: 780px;
          margin: auto;
          padding: 85px 25px 45px;
        }

        .explore-intro h2,
        .gallery-heading h2,
        .explore-cta h2 {
          font-family: 'Playfair Display', serif;
          font-size: clamp(30px, 4vw, 43px);
          font-weight: 600;
          color: #202723;
          margin: 0 0 16px;
        }

        .explore-intro p,
        .gallery-heading p,
        .explore-cta p {
          font-size: 15px;
          line-height: 1.8;
          color: #68716d;
        }

        .explore-categories {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 15px;
          padding: 25px 5% 55px;
        }

        .category-item {
          display: flex;
          align-items: center;
          gap: 9px;
          padding: 12px 19px;
          border: 1px solid rgba(45,100,148,0.20);
          border-radius: 6px;
          background: white;
          color: #315c7c;
          font-size: 13px;
          font-weight: 600;
          cursor: pointer;
          transition: 0.3s;
        }

        .category-item:hover,
        .category-item.active {
          background: #2d6494;
          color: white;
          border-color: #2d6494;
        }

        .category-icon {
          font-size: 17px;
        }

        .explore-gallery {
          padding: 55px 7% 95px;
          background: #fff;
          scroll-margin-top: 35px;
        }

        .gallery-heading {
          text-align: center;
          margin-bottom: 45px;
        }

        .explore-video-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 30px;
          max-width: 1120px;
          margin: auto;
        }

        .explore-video-card {
          background: #f8f5ef;
          border-radius: 9px;
          overflow: hidden;
          border: 1px solid rgba(45,100,148,0.10);
          transition: transform 0.3s, box-shadow 0.3s;
        }

        .explore-video-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 14px 35px rgba(31,50,60,0.10);
        }

        .video-thumbnail {
          position: relative;
          display: block;
          width: 100%;
          height: 285px;
          padding: 0;
          border: none;
          background: #dce7ed;
          cursor: pointer;
          overflow: hidden;
        }

        .video-thumbnail video {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }

        .video-play-button {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          display: grid;
          place-items: center;
          width: 62px;
          height: 62px;
          border-radius: 50%;
          background: rgba(45,100,148,0.88);
          color: white;
          font-size: 21px;
          padding-left: 4px;
          transition: 0.3s;
        }

        .video-thumbnail:hover .video-play-button {
          background: #c49a5a;
          transform: translate(-50%, -50%) scale(1.1);
        }

        .video-card-content {
          padding: 25px 27px 28px;
        }

        .video-card-category {
          font-size: 12px;
          color: #2d6494;
          font-weight: 700;
        }

        .video-card-content h3 {
          font-family: 'Playfair Display', serif;
          font-size: 25px;
          margin: 12px 0;
          color: #202723;
        }

        .video-card-content p {
          font-size: 14px;
          line-height: 1.7;
          color: #68716d;
          margin-bottom: 18px;
        }

        .watch-video-button {
          background: transparent;
          border: none;
          padding: 0;
          color: #2d6494;
          font-size: 14px;
          font-weight: 700;
          cursor: pointer;
        }

        .watch-video-button span {
          margin-left: 7px;
        }

        .explore-cta {
          text-align: center;
          padding: 85px 25px;
          background: #f8f5ef;
        }

        .explore-cta p {
          max-width: 650px;
          margin: 0 auto 28px;
        }

        .video-modal {
          position: fixed;
          inset: 0;
          z-index: 9999;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 25px;
          background: rgba(0,0,0,0.88);
        }

        .video-modal-content {
          position: relative;
          width: min(950px, 100%);
          background: #fff;
          padding: 18px;
          border-radius: 9px;
        }

        .video-modal-close {
          position: absolute;
          top: -18px;
          right: -18px;
          width: 42px;
          height: 42px;
          border: none;
          border-radius: 50%;
          background: #c49a5a;
          color: white;
          font-size: 28px;
          cursor: pointer;
          z-index: 2;
        }

        .full-video-player {
          width: 100%;
          max-height: 70vh;
          display: block;
          background: #111;
          border-radius: 5px;
        }

        .video-modal-content h3 {
          font-family: 'Playfair Display', serif;
          margin: 16px 0 5px;
        }

        .video-modal-content p {
          color: #68716d;
          font-size: 14px;
          margin-bottom: 5px;
        }

        @media (max-width: 768px) {
          .explore-hero {
            height: 540px;
            min-height: 480px;
          }

          .explore-hero-content {
            padding: 135px 7% 90px;
          }

          .explore-hero-content p {
            font-size: 15px;
          }

          .explore-intro {
            padding-top: 65px;
          }

          .explore-categories {
            gap: 10px;
            padding-bottom: 40px;
          }

          .category-item {
            padding: 10px 13px;
            font-size: 12px;
          }

          .explore-gallery {
            padding: 50px 5% 70px;
          }

          .explore-video-grid {
            grid-template-columns: 1fr;
            gap: 22px;
          }

          .video-thumbnail {
            height: 250px;
          }

          .video-modal {
            padding: 12px;
          }

          .video-modal-close {
            top: -14px;
            right: -8px;
          }
        }

        @media (max-width: 420px) {
          .explore-hero-content h1 {
            font-size: 43px;
          }

          .video-thumbnail {
            height: 215px;
          }

          .explore-cta {
            padding: 65px 20px;
          }
        }

      `}</style>

    </main>
  );
}
