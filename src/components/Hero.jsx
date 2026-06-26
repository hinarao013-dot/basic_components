import { useState, useEffect, useCallback } from 'react';
import './Hero.css';

const slides = [
  {
    image: "https://pgc.edu/wp-content/uploads/2025/03/005.jpg",
    title: <>Largest Educational <br /><span>Network in Pakistan</span></>,
    desc: "Step into Pakistan's largest educational network. Join the league of high achievers and shape your future with quality education and modern learning resources.",
    btnPrimary: { text: "Apply Online", link: "#admissions" },
    btnSecondary: { text: "View Programs", link: "#courses" }
  },
  {
    image: "https://pgc.edu/wp-content/uploads/2024/09/03.webp",
    title: <>Shaping the Future <br /><span>of Higher Education</span></>,
    desc: "Offering top-tier Intermediate, Undergraduate, and Graduate programs with state-of-the-art laboratory facilities and experienced mentors.",
    btnPrimary: { text: "BS Admissions", link: "#admissions" },
    btnSecondary: { text: "Intermediate Admissions", link: "#admissions" }
  },
  {
    image: "https://pgc.edu/wp-content/uploads/2025/08/004.webp",
    title: <>Empowering Youth <br /><span>Through Scholarships</span></>,
    desc: "We believe that financial constraints should never stand in the way of talent. Explore our comprehensive scholarship options and fee concessions.",
    btnPrimary: { text: "Explore Scholarships", link: "#scholarships" },
    btnSecondary: { text: "Learn More", link: "#about" }
  },
  {
    image: "https://pgc.edu/wp-content/uploads/2025/10/banner-img.webp",
    title: <>A Force for <br /><span className="red-span">National Progress</span></>,
    desc: "Reconnect with a vibrant community of leaders, innovators, and game changers. Join the PGC Alumni Network and contribute to the nation's success.",
    btnPrimary: { text: "Register Now", link: "#alumni" },
    btnSecondary: { text: "Alumni Portal", link: "https://my.pgc.edu/" }
  }
];

function Hero({ id }) {
  const [current, setCurrent] = useState(0);

  const nextSlide = useCallback(() => {
    setCurrent((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  }, []);

  const prevSlide = () => {
    setCurrent((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  // Set interval for auto shifting slides
  useEffect(() => {
    const timer = setInterval(nextSlide, 6000);
    return () => clearInterval(timer);
  }, [nextSlide]);

  return (
    <section id={id} className="hero-slider">
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`hero-slide ${index === current ? 'active' : ''}`}
        >
          <div
            className="hero-slide-bg"
            style={{ backgroundImage: `url(${slide.image})` }}
          />
          <div className="hero-slide-overlay" />
          <div className="hero-content">
            <div className="hero-text-wrapper">
              <h1 className="hero-title">{slide.title}</h1>
              <p className="hero-desc">{slide.desc}</p>
              <div className="hero-btn-group">
                <a href={slide.btnPrimary.link} className="hero-btn hero-btn-primary">
                  {slide.btnPrimary.text}
                  <svg className="btn-arrow" viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="2.5" fill="none">
                    <line x1="5" y1="12" x2="19" y2="12" />
                    <polyline points="12 5 19 12 12 19" />
                  </svg>
                </a>
                <a href={slide.btnSecondary.link} className="hero-btn hero-btn-secondary">
                  {slide.btnSecondary.text}
                  <svg className="btn-arrow" viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="2.5" fill="none">
                    <line x1="5" y1="12" x2="19" y2="12" />
                    <polyline points="12 5 19 12 12 19" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* Left Arrow */}
      <button
        className="hero-arrow hero-arrow-left"
        onClick={prevSlide}
        aria-label="Previous Slide"
      >
        <svg viewBox="0 0 24 24" stroke="currentColor">
          <polyline points="15 18 9 12 15 6" />
        </svg>
      </button>

      {/* Right Arrow */}
      <button
        className="hero-arrow hero-arrow-right"
        onClick={nextSlide}
        aria-label="Next Slide"
      >
        <svg viewBox="0 0 24 24" stroke="currentColor">
          <polyline points="9 18 15 12 9 6" />
        </svg>
      </button>

      {/* Navigation Dot Indicators */}
      <div className="hero-dots">
        {slides.map((_, index) => (
          <button
            key={index}
            className={`hero-dot ${index === current ? 'active' : ''}`}
            onClick={() => setCurrent(index)}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
}

export default Hero;