import { motion } from "framer-motion";

const titleLines = ["Feliz dia dos namorados,", "Meu príncipe!"];

export default function IntroScreen({ onEnter }) {
  return (
    <motion.section
      className="intro-screen"
      exit={{ opacity: 0, scale: 1.03, filter: "blur(16px)" }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="ambient-particles" aria-hidden="true" />
      <motion.div
        className="intro-content"
        initial={{ opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
      >
        <h1 className="intro-title" aria-label={titleLines.join(" ")}>
          {titleLines.map((line, lineIndex) => (
            <span className="intro-title-line" key={line}>
              {line.split("").map((letter, index) => {
                const letterDelay = lineIndex === 0 ? index : titleLines[0].length + index;
                return (
                  <motion.span
                    aria-hidden="true"
                    key={`${letter}-${lineIndex}-${index}`}
                    initial={{ opacity: 0, y: 22, filter: "blur(12px)" }}
                    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    transition={{ duration: 0.8, delay: 0.35 + letterDelay * 0.055, ease: [0.16, 1, 0.3, 1] }}
                  >
                    {letter === " " ? "\u00a0" : letter}
                  </motion.span>
                );
              })}
            </span>
          ))}
        </h1>
        <motion.p
          initial={{ opacity: 0, y: 18, filter: "blur(10px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.95, delay: 2.65, ease: [0.16, 1, 0.3, 1] }}
        >
          Antes de entrar, respira um pouco. Eu preparei esse cantinho com carinho,
          com nossas fotos, nossas lembranças e tudo que o tempo foi guardando de nós.
        </motion.p>
        <motion.button
          className="primary-button intro-enter-button"
          onClick={onEnter}
          initial={{ opacity: 0, y: 16, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, delay: 3.05, ease: [0.16, 1, 0.3, 1] }}
        >
          Entrar na nossa história
        </motion.button>
      </motion.div>
    </motion.section>
  );
}
