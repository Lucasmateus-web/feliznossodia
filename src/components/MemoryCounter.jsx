import Reveal from "./Reveal.jsx";

const items = ["Desde 2024", "Muitas fotos", "Muitos momentos", "Uma história", "Um amor"];

export default function MemoryCounter() {
  return (
    <section className="section counter-section">
      <div className="counter-grid">
        {items.map((item, index) => (
          <Reveal className="counter-card" key={item} delay={index * 0.05}>
            <span>{item}</span>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
