import { StrictMode } from 'react';
import { prerenderToNodeStream } from 'react-dom/static';
import App from './App';

// Espera todas as seções sob demanda (Suspense) resolverem e devolve o HTML completo.
export async function render() {
  const { prelude } = await prerenderToNodeStream(
    <StrictMode>
      <App />
    </StrictMode>,
    // Sem "fatiar" boundaries grandes: no HTML estático tudo sai inline, sem scripts de troca.
    { progressiveChunkSize: Number.MAX_SAFE_INTEGER }
  );
  let html = '';
  for await (const chunk of prelude) html += chunk;
  return html;
}
