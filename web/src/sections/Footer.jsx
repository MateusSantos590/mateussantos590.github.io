import { FEATURED, NAV, PROFILE } from '../data/content';

const ext = { target: '_blank', rel: 'noopener noreferrer' };

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-grid">
          <div className="footer-brand">
            <a className="brand" href="#inicio">
              <span className="brand-mark" aria-hidden="true">{PROFILE.initials}</span>
              {PROFILE.short}
            </a>
            <p>Suporte de TI, análise de dados e automação. Estudante de ADS em São Paulo.</p>
          </div>
          <nav className="footer-col" aria-labelledby="f-nav">
            <h2 id="f-nav">Navegar</h2>
            <ul>
              {NAV.map(item => (
                <li key={item.id}>
                  <a href={`#${item.id}`}>{item.label}</a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="footer-col">
            <h2 id="f-proj">Projetos</h2>
            <ul aria-labelledby="f-proj">
              {FEATURED.slice(0, 4).map(p => (
                <li key={p.id}>
                  <a href={p.links[0].href} {...ext}>
                    {p.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="footer-col">
            <h2 id="f-contact">Contato</h2>
            <ul aria-labelledby="f-contact">
              <li>
                <a href={`mailto:${PROFILE.email}`}>E-mail</a>
              </li>
              <li>
                <a href={PROFILE.linkedin} {...ext}>
                  LinkedIn
                </a>
              </li>
              <li>
                <a href={PROFILE.github} {...ext}>
                  GitHub
                </a>
              </li>
              <li>
                <a href={PROFILE.cv} download={PROFILE.cvName}>
                  Currículo (PDF)
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 {PROFILE.name}</span>
          <a href="#inicio">Voltar ao topo ↑</a>
        </div>
      </div>
    </footer>
  );
}
