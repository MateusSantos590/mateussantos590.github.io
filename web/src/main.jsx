import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import './styles/tokens.css';
import './styles/global.css';
import App from './App';

const root = document.getElementById('root');
const app = (
  <StrictMode>
    <App />
  </StrictMode>
);

// Em produção o HTML já vem pronto do build (prerender): o React só "acorda" a página.
// Em desenvolvimento o #root chega vazio e a renderização é feita do zero.
if (root.firstElementChild) hydrateRoot(root, app);
else createRoot(root).render(app);
