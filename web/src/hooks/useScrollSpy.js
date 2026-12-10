import { useEffect, useState } from 'react';

// Um único IntersectionObserver para todas as seções. A faixa ativa é uma linha
// fina perto do meio da tela, então só uma seção a cruza por vez.
export default function useScrollSpy(ids) {
  const [active, setActive] = useState(ids[0]);
  const key = ids.join('|');

  useEffect(() => {
    const nodes = key
      .split('|')
      .map(id => document.getElementById(id))
      .filter(Boolean);
    if (!nodes.length) return undefined;
    const observer = new IntersectionObserver(
      entries => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: '-45% 0px -54% 0px', threshold: 0 }
    );
    nodes.forEach(node => observer.observe(node));
    return () => observer.disconnect();
  }, [key]);

  return active;
}
