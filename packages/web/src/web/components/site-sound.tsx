import { useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';

export function SiteSound() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [error, setError] = useState(false);

  const toggle = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (!audio.paused) {
      audio.pause();
      return;
    }
    setError(false);
    audio.volume = 0.3;
    try {
      await audio.play();
    } catch (cause) {
      if (!(cause instanceof DOMException && cause.name === 'AbortError')) setError(true);
    }
  };

  return (
    <div className="site-sound">
      <audio ref={audioRef} src="/audio/ocean-eyes.mp3" preload="none" loop
        onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)}
        onError={() => { setPlaying(false); setError(true); }} />
      <button className="sound-toggle" type="button" aria-pressed={playing} onClick={toggle}>
        {playing ? <Volume2 size={15} aria-hidden="true"/> : <VolumeX size={15} aria-hidden="true"/>}
        Sound {playing ? 'On' : 'Off'}
      </button>
      {error && <p className="text-xs text-neutral-400" role="status">Дуу тоглосонгүй. Дахин оролдоорой.</p>}
    </div>
  );
}
