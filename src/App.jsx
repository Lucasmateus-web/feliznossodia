import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import IntroScreen from "./components/IntroScreen.jsx";
import MusicControl from "./components/MusicControl.jsx";
import Hero from "./components/Hero.jsx";
import InfiniteCarousel from "./components/InfiniteCarousel.jsx";
import Timeline from "./components/Timeline.jsx";
import Gallery from "./components/Gallery.jsx";
import LoveLetters from "./components/LoveLetters.jsx";
import FinalMessage from "./components/FinalMessage.jsx";
import { carouselPhotos } from "./data/photos.js";

const backgroundTrack = {
  title: "Lisboa",
  src: "/audio/videoplayback.mp4"
};

export default function App() {
  const mediaRef = useRef(null);
  const [entered, setEntered] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  const playBackgroundTrack = async () => {
    if (!mediaRef.current) return;
    try {
      await mediaRef.current.play();
      setIsPlaying(true);
    } catch {
      setIsPlaying(false);
    }
  };

  const enterSite = async () => {
    setEntered(true);
    await playBackgroundTrack();
  };

  const toggleMusic = async () => {
    if (!mediaRef.current) return;
    if (mediaRef.current.paused) {
      await playBackgroundTrack();
      return;
    }
    mediaRef.current.pause();
    setIsPlaying(false);
  };

  return (
    <>
      <video
        ref={mediaRef}
        className="background-audio-media"
        loop
        playsInline
        preload="auto"
        aria-hidden="true"
        tabIndex="-1"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
      >
        <source src={backgroundTrack.src} type="video/mp4" />
      </video>
      <AnimatePresence>{!entered && <IntroScreen onEnter={enterSite} />}</AnimatePresence>
      {entered && (
        <motion.main
          className="site-shell"
          initial={{ opacity: 0, y: 28, filter: "blur(14px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
        >
          <Hero />
          <InfiniteCarousel
            title="Algumas lembranças não passam. Elas ficam."
            text="Essas fotos me trazem lembranças lindas desde do dia em que te conheci, até hoje."
            photos={carouselPhotos}
            direction="left"
          />
          <Timeline />
          <Gallery />
          <LoveLetters />
          <FinalMessage />
        </motion.main>
      )}
      {entered && <MusicControl track={backgroundTrack} isPlaying={isPlaying} onToggle={toggleMusic} />}
    </>
  );
}
