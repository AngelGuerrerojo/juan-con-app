import audioUrl from './mahoraga.m4a';

export function reproducirMahoraga() {
  const audio = new Audio(audioUrl);
  audio.volume = 1;
  audio.play().catch(() => {});
}
