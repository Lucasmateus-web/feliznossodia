import { useMemo } from "react";
import { motion } from "framer-motion";
import { lisboaPhotos } from "../data/photos.js";

function shufflePhotos(photos) {
  return [...photos].sort(() => Math.random() - 0.5);
}

export default function Hero() {
  const heroPhotos = useMemo(() => shufflePhotos(lisboaPhotos), []);
  const isBlackAndWhite = useMemo(() => Math.random() > 0.5, []);
  const mainPhoto = heroPhotos[0];
  const floaters = heroPhotos.slice(1, 3);

  return (
    <section className={`hero section ${isBlackAndWhite ? "hero-bw" : "hero-color"}`}>
      <div className="hero-copy">
        <motion.h1 initial={{ opacity: 0, y: 32 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
          O começo da história que mudou nossas vidas.
        </motion.h1>
        <motion.p initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.12 }}>
          De 2024 até aqui, muita coisa aconteceu. Algumas fases mudaram, alguns dias foram leves,
          outros nem tanto, mas em todos eles existe algo que ficou marcado em mim: você.
        </motion.p>
      </div>
      <motion.div className="hero-visual" initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1 }}>
        <img className="hero-main-photo" src={mainPhoto} alt="Memória principal do casal em Lisboa" onError={(event) => event.currentTarget.remove()} />
        {floaters.map((photo, index) => (
          <motion.img
            key={photo}
            className={`floating-photo floating-photo-${index + 1}`}
            src={photo}
            alt=""
            onError={(event) => event.currentTarget.remove()}
            animate={{ y: [0, -12, 0], rotate: [index - 2, index + 2, index - 2] }}
            transition={{ duration: 5 + index, repeat: Infinity, ease: "easeInOut" }}
          />
        ))}
      </motion.div>
    </section>
  );
}
