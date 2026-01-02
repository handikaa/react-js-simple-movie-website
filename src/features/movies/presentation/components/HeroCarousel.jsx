import { useMemo, useState } from "react";

export default function HeroCarousel({ movies = [] }) {
  const slides = useMemo(() => movies.filter((m) => m?.backdrop_path).slice(0, 8), [movies]);
  const [active, setActive] = useState(0);

  const hasSlides = slides.length > 0;

  const goPrev = () => {
    if (!hasSlides) return;
    setActive((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const goNext = () => {
    if (!hasSlides) return;
    setActive((prev) => (prev + 1) % slides.length);
  };

  const current = hasSlides ? slides[active] : null;

  return (
    <section className="hero">
      {/* background image */}
      <div
        className="heroBg"
        style={{
          backgroundImage: current?.backdrop_path ? `url(${current.backdrop_path})` : "none",
        }}
      />

      {/* overlay gelap biar teks kebaca */}
      <div className="heroOverlay" />

      {/* title FIX (sesuai permintaan kamu) */}
      <div className="heroContent">
        <h1 className="heroTitle">
          Unlimited <span className="accent">Entertainment</span>,<br />
          Movies, TV shows, &amp; More.
        </h1>
        <p className="heroBrand">Filmagnet</p>
      </div>

      {/* arrow */}
      <button className="heroArrow heroArrowLeft" onClick={goPrev} aria-label="Previous slide">
        ‹
      </button>
      <button className="heroArrow heroArrowRight" onClick={goNext} aria-label="Next slide">
        ›
      </button>

      {/* dots */}
      <div className="heroDots">
        {slides.map((_, idx) => (
          <button key={idx} className={`heroDot ${idx === active ? "isActive" : ""}`} onClick={() => setActive(idx)} aria-label={`Go to slide ${idx + 1}`} />
        ))}
      </div>
    </section>
  );
}
