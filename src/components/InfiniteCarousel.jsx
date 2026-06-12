import Reveal from "./Reveal.jsx";

export default function InfiniteCarousel({ title, text, photos, direction = "left", variant = "", slow = false, large = false }) {
  const safePhotos = photos?.length ? photos : [];
  const duplicated = [...safePhotos, ...safePhotos, ...safePhotos];
  const paragraph = text || title;

  return (
    <section className={`section carousel-section ${large ? "carousel-large" : ""}`}>
      <Reveal className="carousel-paragraph">
        {paragraph && <p>{paragraph}</p>}
      </Reveal>
      <div className="carousel-mask">
        <div className={`carousel-track ${direction === "right" ? "reverse" : ""} ${slow ? "slow" : ""}`}>
          {duplicated.map((photo, index) => (
            <figure className={`carousel-card ${variant}`} key={`${photo}-${index}`}>
              <img src={photo} alt="Lembrança do casal" onError={(event) => event.currentTarget.closest("figure")?.remove()} />
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
