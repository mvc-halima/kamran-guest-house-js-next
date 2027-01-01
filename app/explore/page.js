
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

const heroVideos = [videos[0], videos[1], videos[4]];

export default function ExplorePage() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [readySlides, setReadySlides] = useState([]);
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedVideo, setSelectedVideo] = useState(null);

  const heroRefs = useRef([]);
  const activeSlideRef = useRef(0);
  const readySlidesRef = useRef(new Set());
  const switchTimerRef = useRef(null);
  const switchingRef = useRef(false);

  // Keep the active slide reference updated.
  useEffect(() => {
    activeSlideRef.current = activeSlide;
  }, [activeSlide]);

  // Preload all three hero videos.
  useEffect(() => {
    heroRefs.current.forEach((video) => {
      if (video) {
        video.load();
      }
    });

    return () => {
      if (switchTimerRef.current) {
        clearTimeout(switchTimerRef.current);
      }
    };
  }, []);

  // Record video readiness.
  const handleVideoReady = (index) => {
    readySlidesRef.current.add(index);

    setReadySlides((previous) =>
      previous.includes(index) ? previous : [...previous, index]
    );

    if (index === activeSlideRef.current) {
      const video = heroRefs.current[index];

      if (video && video.paused) {
        video.play().catch(() => {});
      }
    }
  };

  // Play only the active hero video.
  useEffect(() => {
    heroRefs.current.forEach((video, index) => {
      if (!video) return;

      if (index === activeSlide) {
        video.play().catch(() => {});
      } else {
        video.pause();
      }
    });
  }, [activeSlide, readySlides]);

  // Switch to the next video only after it is ready.
  useEffect(() => {
    const scheduleNext = () => {
      if (switchTimerRef.current) {
        clearTimeout(switchTimerRef.current);
      }

      switchTimerRef.current = setTimeout(() => {
        if (switchingRef.current) return;

        const current = activeSlideRef.current;
        const next = (current + 1) % heroVideos.length;

        if (!readySlidesRef.current.has(next)) {
          scheduleNext();
          return;
        }

        switchingRef.current = true;
        setActiveSlide(next);

        // Allow the crossfade to finish before scheduling again.
        setTimeout(() => {
          switchingRef.current = false;
          scheduleNext();
        }, 1300);
      }, 6500);
    };

    if (readySlides.includes(activeSlide)) {
      scheduleNext();
    }

    return () => {
      if (switchTimerRef.current) {
        clearTimeout(switchTimerRef.current);
      }
    };
  }, [activeSlide, readySlides]);

  // Repeat each hero clip after 6.5 seconds.
  const handleHeroTimeUpdate = (video) => {
    if (video.currentTime >= 6.5) {
      video.currentTime = 0;

      if (!video.paused) {
        video.play().catch(() => {});
      }
    }
  };

  // Manual slide selection.
  const changeHeroSlide = (index) => {
    if (!readySlidesRef.current.has(index)) return;

    if (switchTimerRef.current) {
      clearTimeout(switchTimerRef.current);
    }

    setActiveSlide(index);
  };

  // Close video popup with Escape.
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

  // Filter gallery videos.
  const filteredVideos =
    activeCategory === "All"
      ? videos
      : videos.filter((video) => video.category === activeCategory);

  // Category selection.
  const handleCategoryClick = (category) => {
    setActiveCategory(category);

    document
      .getElementById("explore-gallery")
      ?.scrollIntoView({ behavior: "smooth" });
  };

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
              playsInline
              preload="auto"
              onCanPlay={() => handleVideoReady(index)}
              onLoadedData={() => handleVideoReady(index)}
              onTimeUpdate={(event) =>
                handleHeroTimeUpdate(event.currentTarget)
              }
            />
          ))}
        </div>

        <div className="explore-hero-overlay" />

        {/* HOME ICON */}

        <a
          href="/"
          className="explore-top-home"
          aria-label="Go to Home"
          title="Home"
        >
          <svg
            viewBox="0 0 24 24"
            width="19"
            height="19"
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
        </a>

        {/* HERO CONTENT */}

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

          <div className="explore-hero-actions">
            <a
              href="#explore-gallery"
              className="explore-hero-button"
            >
              Discover Our Property
            </a>
          </div>

        </div>

        {/* SLIDE INDICATORS */}

        <div className="hero-slide-indicators">
          {heroVideos.map((video, index) => (
            <button
              key={video.id}
              className={activeSlide === index ? "selected" : ""}
              onClick={() => changeHeroSlide(index)}
              disabled={!readySlides.includes(index)}
              aria-label={`Show ${video.title}`}
            />
          ))}
        </div>

      </section>

      {/* CATEGORY ICONS */}

      <section className="explore-categories">

        <button
          className={`category-item ${
            activeCategory === "All" ? "active" : ""
          }`}
          onClick={() => handleCategoryClick("All")}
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
            onClick={() => handleCategoryClick(category.name)}
          >
            <span className="category-icon">
              {category.icon}
            </span>
            <span>{category.name}</span>
          </button>
        ))}

      </section>

      {/* VIDEO GALLERY */}

      <section
        className="explore-gallery"
        id="explore-gallery"
      >

        <div className="gallery-heading">

          <span className="section-label">
            EXPLORE OUR PROPERTY
          </span>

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
            <article
              className="explore-video-card"
              key={video.id}
            >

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

                <span className="video-play-button">
                  ▶
                </span>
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

        <span className="section-label">
          YOUR STAY STARTS HERE
        </span>

        <h2>Experience Our Hospitality</h2>

        <p>
          We look forward to welcoming you to Kamran Guest House.
          Book your stay and enjoy a comfortable experience.
        </p>

        <a href="/booking" className="explore-cta-button">
          Book Your Stay
        </a>

      </section>

      {/* VIDEO POPUP */}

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

        /* HERO */

        .explore-hero {
          position: relative;
          height: 560px;
          min-height: 480px;
          padding: 0 !important;
          overflow: hidden;
          isolation: isolate;
          background: transparent !important;
        }

        .explore-hero-videos {
          position: absolute;
          inset: 0;
          z-index: 0;
          background: transparent !important;
        }

        .explore-hero-video {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          opacity: 0;
          visibility: visible;
          transition: opacity 1.2s ease-in-out;
          pointer-events: none;
        }

        .explore-hero-video.active {
          opacity: 1;
        }

        /* TRANSPARENT BLUE OVERLAY */

        .explore-hero-overlay {
          position: absolute;
          inset: 0;
          z-index: 1;
          pointer-events: none;
          background: linear-gradient(
            90deg,
            rgba(22, 139, 210, 0.30),
            rgba(22, 139, 210, 0.16),
            rgba(22, 139, 210, 0.04)
          );
        }

        /* HOME ICON */

        .explore-top-home {
          position: absolute;
          top: 22px;
          left: 6%;
          z-index: 5;
          width: 35px;
          height: 35px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #ffffff;
          background: transparent;
          border: 1px solid rgba(255,255,255,0.8);
          border-radius: 5px;
          text-decoration: none;
          transition: background 0.3s ease;
        }

        .explore-top-home:hover {
          background: rgba(255,255,255,0.18);
        }

        /* HERO CONTENT */

        .explore-hero-content {
          position: relative;
          z-index: 2;
          max-width: 850px;
          padding: 120px 8% 85px;
          color: white;
        }

        .explore-eyebrow,
        .section-label {
          display: block;
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 3px;
          color: #c49a5a;
          margin-bottom: 15px;
        }

        .explore-hero-content h1 {
          font-family: 'Playfair Display', serif;
          font-size: clamp(44px, 6vw, 76px);
          line-height: 1.12;
          margin: 0 0 18px;
          font-weight: 600;
        }

        .explore-hero-content h1 span {
          color: #e6c28b;
        }

        .explore-hero-content p {
          max-width: 590px;
          font-size: 16px;
          line-height: 1.7;
          margin-bottom: 24px;
        }

        .explore-hero-actions {
          display: flex;
          align-items: center;
          gap: 12px;
          flex-wrap: wrap;
        }

        /* BRIGHT VS CODE BLUE BUTTONS */

        .explore-hero-button,
        .explore-cta-button {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          background: rgba(22, 139, 210, 0.85);
          color: white;
          text-decoration: none;
          padding: 15px 25px;
          min-height: 48px;
          border-radius: 5px;
          font-size: 14px;
          font-weight: 600;
          border: 1px solid rgba(255, 255, 255, 0.35);
          transition: 0.3s;
        }

        .explore-hero-button:hover,
        .explore-cta-button:hover {
          background: #2196E3;
          transform: translateY(-2px);
        }

        /* INDICATORS */

        .hero-slide-indicators {
          position: absolute;
          bottom: 22px;
          left: 8%;
          display: flex;
          gap: 10px;
          z-index: 3;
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

        .hero-slide-indicators button:disabled {
          cursor: default;
        }

        /* CATEGORIES */

        .explore-categories {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          align-items: center;
          gap: 12px;
          padding: 20px 5% 28px;
          background: #f8f5ef;
        }

        .category-item {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 9px;
          min-height: 48px;
          padding: 11px 19px;
          border: 1px solid rgba(22, 139, 210, 0.20);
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
          background: #168BD2;
          color: white;
          border-color: #168BD2;
        }

        .category-icon {
          font-size: 17px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          line-height: 1;
        }

        /* GALLERY */

        .explore-gallery {
          padding: 38px 6% 55px !important;
          background: #fff;
          scroll-margin-top: 25px;
        }

        .gallery-heading {
          text-align: center;
          margin-bottom: 28px;
        }

        .gallery-heading h2,
        .explore-cta h2 {
          font-family: 'Playfair Display', serif;
          font-size: clamp(30px, 4vw, 43px);
          font-weight: 600;
          color: #202723;
          margin: 0 0 10px;
        }

        .gallery-heading p,
        .explore-cta p {
          font-size: 14px;
          line-height: 1.7;
          color: #68716d;
        }

        .explore-video-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 22px;
          max-width: 1120px;
          margin: auto;
          align-items: stretch;
        }

        .explore-video-card {
          display: flex;
          flex-direction: column;
          background: #f8f5ef;
          border-radius: 9px;
          overflow: hidden;
          border: 1px solid rgba(22, 139, 210, 0.12);
          transition: transform 0.3s, box-shadow 0.3s;
        }

        .explore-video-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 14px 35px rgba(31,50,60,0.10);
        }

        .video-thumbnail {
          position: relative;
          display: block;
          width: 100%;
          height: 255px;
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
          background: rgba(22, 139, 210, 0.88);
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
          flex: 1;
          padding: 19px 22px 21px;
        }

        .video-card-category {
          font-size: 12px;
          color: #168BD2;
          font-weight: 700;
        }

        .video-card-content h3 {
          font-family: 'Playfair Display', serif;
          font-size: 23px;
          margin: 9px 0;
          color: #202723;
        }

        .video-card-content p {
          font-size: 14px;
          line-height: 1.7;
          color: #68716d;
          margin-bottom: 14px;
        }

        .watch-video-button {
          background: transparent;
          border: none;
          padding: 0;
          color: #168BD2;
          font-size: 14px;
          font-weight: 700;
          cursor: pointer;
        }

        .watch-video-button span {
          margin-left: 7px;
        }

        /* BOOKING SECTION */

        .explore-cta {
          text-align: center;
          padding: 48px 20px !important;
          background: #f8f5ef;
        }

        .explore-cta p {
          max-width: 650px;
          margin: 0 auto 20px;
        }

        /* VIDEO POPUP */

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

        /* TABLET AND MOBILE */

        @media (max-width: 768px) {

          .explore-hero {
            height: 540px;
            min-height: 480px;
          }

          .explore-top-home {
            top: 15px;
            left: 5%;
            width: 32px;
            height: 32px;
          }

          .explore-hero-content {
            padding: 120px 6% 75px;
          }

          .explore-hero-content p {
            font-size: 15px;
          }

          .explore-categories {
            gap: 9px;
            padding: 18px 4% 22px;
          }

          .category-item {
            min-height: 44px;
            padding: 10px 13px;
            font-size: 12px;
          }

          .explore-gallery {
            padding: 30px 5% 42px !important;
          }

          .explore-video-grid {
            grid-template-columns: 1fr;
            gap: 18px;
          }

          .video-thumbnail {
            height: 235px;
          }

          .video-modal {
            padding: 12px;
          }

          .video-modal-close {
            top: -14px;
            right: -8px;
          }

          .explore-cta {
            padding: 42px 20px !important;
          }
        }

        @media (max-width: 420px) {

          .explore-hero-content {
            padding: 105px 5% 75px;
          }

          .explore-hero-content h1 {
            font-size: 43px;
          }

          .explore-hero-actions {
            gap: 9px;
          }

          .explore-hero-button {
            padding: 13px 17px;
            font-size: 13px;
          }

          .explore-categories {
            gap: 8px;
          }

          .category-item {
            padding: 9px 11px;
            font-size: 11px;
          }

          .video-thumbnail {
            height: 215px;
          }
        }

      `}</style>

    </main>
  );
}
