// Só mouse/trackpad. Em toque o canvas do Crosshair nem é montado.
export const POINTER_FINE = '(hover: hover) and (pointer: fine)';

// Configuração única do <Crosshair /> (Hero e grade de projetos).
export const CROSSHAIR = {
  color: '#f5a524',
  opacity: 0.4,
  fade: 0.7,
  smoothing: 0.3,
  targetEffect: 'lock',
  targetSelector: 'a, button, [data-crosshair-target]',
  style: { zIndex: 'var(--z-crosshair)' }
};
