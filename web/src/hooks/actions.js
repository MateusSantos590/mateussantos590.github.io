// Aviso global leve: qualquer componente dispara, o <Toast /> escuta.
export const TOAST_EVENT = 'mt:toast';

export function showToast(message) {
  window.dispatchEvent(new CustomEvent(TOAST_EVENT, { detail: message }));
}

export async function copyText(text, message = 'Copiado') {
  let ok;
  try {
    await navigator.clipboard.writeText(text);
    ok = true;
  } catch {
    const area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();
    try {
      ok = document.execCommand('copy');
    } catch {
      ok = false;
    }
    area.remove();
  }
  showToast(ok ? message : 'Não foi possível copiar. Selecione o texto manualmente.');
  return ok;
}

export function openExternal(url) {
  window.open(url, '_blank', 'noopener,noreferrer');
}

export function goToSection(id) {
  const node = document.getElementById(id);
  if (!node) return;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  node.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
  node.focus({ preventScroll: true });
  history.replaceState(null, '', id === 'inicio' ? location.pathname : `#${id}`);
}
