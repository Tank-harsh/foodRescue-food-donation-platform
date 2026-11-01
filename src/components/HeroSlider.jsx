import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "./HeroSlider.css";

// ------------------------------------------------------------------
// EDIT THIS LIST to change the slides.
//   image    -> file inside  public/images/  (you add the photos there)
//   fallback -> background colour shown until the image exists
// ------------------------------------------------------------------
const slides = [
  {
    image: "/images/slide1.jpeg",
    fallback: "#388e3c",
    heading: "Save Food, Feed Lives",
    text: "Connecting restaurants and stores with NGOs to reduce food wastage.",
    buttonText: "Register as Donor",
    link: "/register",
  },
  {
    image: "/images/slide2.jpeg",
    fallback: "#2e7d32",
    heading: "Hungry people near you",
    text: "NGOs can browse fresh surplus food in their city and claim it in one click.",
    buttonText: "Browse Listings",
    link: "/listings",
  },
  {
    image: "/images/slide3.avif",
    fallback: "#1b5e20",
    heading: "200 plates left after a wedding? Donate, don't dump",
    text: "Post your extra food in a minute and let an NGO pick it up.",
    buttonText: "Post Food",
    link: "/post-listing",
  },
];

const SLIDE_TIME = 3000; // 5 seconds

function HeroSlider() {
  const [current, setCurrent] = useState(0); // which slide is showing (0, 1, 2)
  const [paused, setPaused] = useState(false); // true while the mouse is over the slider

  const goNext = () => setCurrent((current + 1) % slides.length);
  const goPrev = () =>
    setCurrent((current - 1 + slides.length) % slides.length);

  // Auto-play: after 5 seconds go to the next slide.
  // It runs again every time "current" changes, so clicking an arrow or dot
  // also restarts the 5 second timer.
  useEffect(() => {
    if (paused) return;
    const timer = setTimeout(goNext, SLIDE_TIME);
    return () => clearTimeout(timer); // clean up when slide changes / page closes
  }, [current, paused]);

  return (
    <section
      className="hero-slider"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {slides.map((slide, index) => (
        <div
          key={slide.heading}
          className={index === current ? "hero-slide active" : "hero-slide"}
          style={{
            backgroundColor: slide.fallback,
            // dark overlay on top of the photo so white text is easy to read
            backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.4)), url(${slide.image})`,
          }}
        >
          <div className="hero-content">
            <h1>{slide.heading}</h1>
            <p>{slide.text}</p>
            <Link to={slide.link} className="hero-btn">
              {slide.buttonText}
            </Link>
          </div>
        </div>
      ))}

      <button
        className="hero-arrow left"
        onClick={goPrev}
        aria-label="Previous slide"
      >
        ‹
      </button>
      <button
        className="hero-arrow right"
        onClick={goNext}
        aria-label="Next slide"
      >
        ›
      </button>

      <div className="hero-dots">
        {slides.map((slide, index) => (
          <button
            key={slide.heading}
            className={index === current ? "dot active" : "dot"}
            onClick={() => setCurrent(index)}
            aria-label={"Go to slide " + (index + 1)}
          />
        ))}
      </div>
    </section>
  );
}

export default HeroSlider;
