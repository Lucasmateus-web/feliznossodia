import Reveal from "./Reveal.jsx";
import { loveThings } from "../data/letters.js";

export default function ThingsILove() {
  return (
    <section className="section love-things">
      <Reveal className="section-heading things-heading">
        <h2>Coisas que eu amo em você</h2>
      </Reveal>
      <div className="things-grid">
        {loveThings.map(([title, text], index) => (
          <Reveal className="thing-card" key={title} delay={index * 0.04}>
            <span>{String(index + 1).padStart(2, "0")}</span>
            <h3>{title}</h3>
            <p>{text}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
