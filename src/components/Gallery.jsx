import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { useState } from "react";
import Reveal from "./Reveal.jsx";
import { galleryPhotos } from "../data/photos.js";

const captions = [
  "Eu lembro da sensação desse dia. A gente ali, perto, e eu com aquela vontade boba de guardar tudo.",
  "Essa foto tem um silêncio bonito. Daqueles que só existem quando o coração está em paz.",
  "Eu gosto de ver a gente assim, sem precisar de muito para parecer tudo.",
  "Esse foi um daqueles momentos simples que depois a gente entende que eram enormes.",
  "Aqui eu estava feliz de um jeito tão leve, tão nosso.",
  "Tem fotos que não precisam explicar nada. Só mostram o quanto estar perto de você me faz bem."
];

export default function Gallery() {
  const [selected, setSelected] = useState(null);

  return (
    <section className="section gallery-section">
      <Reveal className="section-heading gallery-heading">
        <h2>As lembranças que o meu coração transborda de amor.</h2>
      </Reveal>
      <div className="gallery-grid">
        {galleryPhotos.map((photo, index) => {
          const caption = captions[index] || "";
          return (
            <Reveal className={`gallery-item item-${index % 6}`} key={photo} delay={(index % 4) * 0.04}>
              <button onClick={() => setSelected({ photo, caption })}>
                <img src={photo} alt={caption || "Lembrança do casal"} onError={(event) => event.currentTarget.closest(".gallery-item")?.remove()} />
              </button>
              {caption && <p>{caption}</p>}
            </Reveal>
          );
        })}
      </div>
      <AnimatePresence>
        {selected && (
          <motion.div className="modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSelected(null)}>
            <motion.div className="photo-modal" initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} onClick={(event) => event.stopPropagation()}>
              <button className="icon-button" onClick={() => setSelected(null)} aria-label="Fechar foto"><X size={20} /></button>
              <img src={selected.photo} alt={selected.caption || "Lembrança do casal"} />
              {selected.caption && <p>{selected.caption}</p>}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
