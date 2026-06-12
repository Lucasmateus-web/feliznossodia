import { Pause, Play } from "lucide-react";
import Reveal from "./Reveal.jsx";

export default function MusicSection({ tracks, currentTrack, isPlaying, onToggle, onSelectTrack }) {
  return (
    <section className="section music-section">
      <Reveal className="music-card music-card-refined">
        <div className="music-copy">
          <h2>As músicas que também contam a nossa história.</h2>
          <p>
            Lisboa começa tocando quando você entra, porque ela guarda um pedaço especial de nós.
            Mas deixei aqui outras músicas para escolher, trocar e sentir cada lembrança de um jeito diferente.
          </p>
        </div>

        <div className="music-player">
          <div className="music-player-top">
            <span>Tocando agora</span>
            <strong>{currentTrack.title}</strong>
          </div>

          <div className={`sound-bars ${isPlaying ? "playing" : ""}`} aria-hidden="true">
            {Array.from({ length: 18 }).map((_, index) => <i key={index} />)}
          </div>

          <button className="secondary-button music-main-button" onClick={onToggle}>
            {isPlaying ? <Pause size={18} /> : <Play size={18} />}
            {isPlaying ? "Pausar" : "Tocar"}
          </button>

          <div className="track-list">
            {tracks.map((track) => (
              <button
                className={track.src === currentTrack.src ? "active" : ""}
                key={track.src}
                onClick={() => onSelectTrack(track)}
              >
                <span>{track.title}</span>
                <small>{track.src === currentTrack.src && isPlaying ? "tocando" : "selecionar"}</small>
              </button>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
