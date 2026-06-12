import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useState } from "react";
import Reveal from "./Reveal.jsx";
import { letters } from "../data/letters.js";

export default function LoveLetters() {
  const [open, setOpen] = useState(null);

  return (
    <section className="section letters-section">
      <Reveal className="section-heading">
        <h2>Algumas coisas que eu queria te dizer</h2>
      </Reveal>
      <div className="letters-grid">
        {letters.map((letter, index) => (
          <Reveal key={letter.title} delay={index * 0.04}>
            <button className={`letter-card ${open === index ? "opened" : ""}`} onClick={() => setOpen(open === index ? null : index)}>
              <span className="letter-number">{String(index + 1).padStart(2, "0")}</span>
              <strong>{letter.title}</strong>
              <span className="letter-hint">
                {open === index ? "Fechar carta" : "Ler carta"}
                <ChevronDown size={16} />
              </span>
              <AnimatePresence>
                {open === index && (
                  <motion.div
                    className="letter-body"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                  >
                    {letter.text.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </button>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
