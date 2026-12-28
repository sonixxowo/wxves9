import { useCallback, useEffect, useRef, useState } from 'react';
import { TRACKS } from '../data/tracks';
import { PlayerContext, formatTime } from './PlayerContext';

// A single audio element shared across every page so playback survives navigation.
const audio = typeof window !== 'undefined' ? new Audio() : null;
if (audio) audio.preload = 'metadata';

export default function PlayerProvider({ children }) {
  const [currentIndex, setCurrentIndex] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(0.8);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  const currentIndexRef = useRef(currentIndex);
  useEffect(() => {
    currentIndexRef.current = currentIndex;
  }, [currentIndex]);

  const play = useCallback(
    (index) => {
      if (!audio) return;
      const target = ((index % TRACKS.length) + TRACKS.length) % TRACKS.length;
      if (target === currentIndex) {
        audio.play().catch(() => {});
        setIsPlaying(true);
        return;
      }
      setCurrentIndex(target);
      setCurrentTime(0);
      setDuration(0);
      audio.src = TRACKS[target].audioSrc;
      audio.play().catch(() => {});
      setIsPlaying(true);
    },
    [currentIndex]
  );

  const playRef = useRef(play);
  useEffect(() => {
    playRef.current = play;
  }, [play]);

  // toggle() acts on the current track; toggle(index) acts on that track.
  const toggle = useCallback(
    (index) => {
      if (!audio) return;
      if (index !== undefined && index !== currentIndex) {
        play(index);
        return;
      }
      if (currentIndex === null) {
        play(0);
      } else if (isPlaying) {
        audio.pause();
        setIsPlaying(false);
      } else {
        audio.play().catch(() => {});
        setIsPlaying(true);
      }
    },
    [currentIndex, isPlaying, play]
  );

  const next = useCallback(() => {
    play(currentIndex === null ? 0 : (currentIndex + 1) % TRACKS.length);
  }, [play, currentIndex]);

  const prev = useCallback(() => {
    if (!audio) return;
    if (audio.currentTime > 3) {
      audio.currentTime = 0;
      setCurrentTime(0);
      return;
    }
    play(currentIndex === null ? 0 : (currentIndex - 1 + TRACKS.length) % TRACKS.length);
  }, [play, currentIndex]);

  const stop = useCallback(() => {
    if (!audio) return;
    audio.pause();
    audio.currentTime = 0;
    setCurrentTime(0);
    setIsPlaying(false);
    setCurrentIndex(null);
  }, []);

  const seek = useCallback((time) => {
    if (!audio) return;
    audio.currentTime = time;
    setCurrentTime(time);
  }, []);

  const changeVolume = useCallback((value) => {
    setVolume(value);
    if (value > 0) setIsMuted(false);
  }, []);
  const toggleMute = useCallback(() => setIsMuted((m) => !m), []);

  useEffect(() => {
    if (audio) audio.muted = isMuted;
  }, [isMuted]);

  useEffect(() => {
    if (audio) audio.volume = volume;
  }, [volume]);

  useEffect(() => {
    if (!audio) return;
    const onTime = () => setCurrentTime(audio.currentTime);
    const onMeta = () => setDuration(Number.isFinite(audio.duration) ? audio.duration : 0);
    const onEnded = () => {
      const cur = currentIndexRef.current;
      if (cur === null) return;
      if (cur < TRACKS.length - 1) {
        playRef.current(cur + 1);
      } else {
        audio.currentTime = 0;
        setCurrentTime(0);
        setIsPlaying(false);
      }
    };
    audio.addEventListener('timeupdate', onTime);
    audio.addEventListener('loadedmetadata', onMeta);
    audio.addEventListener('ended', onEnded);
    return () => {
      audio.removeEventListener('timeupdate', onTime);
      audio.removeEventListener('loadedmetadata', onMeta);
      audio.removeEventListener('ended', onEnded);
    };
  }, []);

  const value = {
    tracks: TRACKS,
    currentIndex,
    isPlaying,
    isMuted,
    volume,
    currentTime,
    duration,
    play,
    toggle,
    next,
    prev,
    stop,
    seek,
    changeVolume,
    toggleMute,
    formatTime,
  };

  return <PlayerContext.Provider value={value}>{children}</PlayerContext.Provider>;
}
