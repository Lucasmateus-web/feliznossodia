import { Music2, Play } from "lucide-react";

export default function MusicControl({ track, isPlaying, onToggle }) {
  return (
    <button className="music-control" onClick={onToggle} aria-label={`Controlar música ${track.title}`}>
      {isPlaying ? <Music2 size={17} /> : <Play size={17} />}
      <span>{isPlaying ? `${track.title} tocando` : `Tocar ${track.title}`}</span>
    </button>
  );
}
