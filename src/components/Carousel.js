import { useRef } from "react";

const Carousel = ({ title, note, children }) => {
  const track = useRef(null);

  const scroll = (direction) =>
    track.current.scrollBy({
      left: direction * track.current.clientWidth * 0.8,
      behavior: "smooth",
    });

  return (
    <section className="carousel">
      <div className="section-head">
        <h2>{title}</h2>
        <div className="arrows">
          <button type="button" aria-label="Scroll left" onClick={() => scroll(-1)}>
            ←
          </button>
          <button type="button" aria-label="Scroll right" onClick={() => scroll(1)}>
            →
          </button>
        </div>
      </div>
      {note && <p className="info-muted">{note}</p>}
      <div className="scroller" ref={track}>
        {children}
      </div>
    </section>
  );
};

export default Carousel;
