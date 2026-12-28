import { createContext, useContext } from 'react';

export const PlayerContext = createContext(null);

export const usePlayer = () => useContext(PlayerContext);

export function formatTime(seconds) {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60).toString().padStart(2, '0');
  return `${m}:${s}`;
}
