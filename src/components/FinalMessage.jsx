import { AnimatePresence, motion } from "framer-motion";
import { Heart, X } from "lucide-react";
import { useState } from "react";
import Reveal from "./Reveal.jsx";

export default function FinalMessage() {
  const [open, setOpen] = useState(false);

  return (
    <section className="section final-section">
      <Reveal className="final-content">
        <h2>Eu escolheria você de novo.</h2>
        <p>
          Em 2024, em 2025, em 2026 e em todos os dias que ainda vierem. Obrigado por fazer parte
          da minha vida de um jeito tão bonito. Esse site é só uma pequena forma de mostrar que cada
          momento com você importa para mim.
        </p>
        <p>
          Feliz Dia dos Namorados, meu amor. Esse site não guarda tudo que eu sinto, porque nem caberia.
          Mas guarda um pouco do que você representa para mim: carinho, memória, presença e amor.
        </p>
        <p>De 2024 até aqui, obrigado por ser parte da minha história favorita.</p>
        <button className="primary-button" onClick={() => setOpen(true)}><Heart size={18} />Eu te amo</button>
      </Reveal>
      <AnimatePresence>
        {open && (
          <motion.div className="modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <motion.div className="love-modal" initial={{ opacity: 0, y: 24, scale: 0.94 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, scale: 0.96 }}>
              <button className="icon-button" onClick={() => setOpen(false)} aria-label="Fechar mensagem"><X size={20} /></button>
              <Heart size={34} />
              <p>Eu te amo mais do que essas palavras conseguem explicar. Feliz Dia dos Namorados, meu amor.</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
