import { ArrowUpRight01Icon, Download04Icon } from '@hugeicons/core-free-icons';
import Icon from '../components/Icon';
import { PROFILE, PROOF, TOOLS } from '../data/content';

// Diagrama decorativo do método (Ouvir → Isolar → Documentar), só em telas largas.
function Flow() {
  return (
    <div className="flow" aria-hidden="true">
      <svg viewBox="0 0 600 132" preserveAspectRatio="none">
        <path d="M120 26 H230 Q250 26 250 46 V74 Q250 94 270 94 H300" />
        <path d="M430 94 H460 Q480 94 480 74 V46 Q480 26 500 26 H520" />
      </svg>
      <span className="flow-node" style={{ left: 0, top: 8 }}>
        <span className="label-tag">01</span>Ouvir
      </span>
      <span className="flow-status" style={{ left: '50%', top: 56, transform: 'translateX(-50%)' }}>
        Isolando a causa…
      </span>
      <span className="flow-node is-live" style={{ left: '50%', top: 76, transform: 'translateX(-50%)' }}>
        <span className="label-tag">03</span>Isolar
      </span>
      <span className="flow-node" style={{ right: 0, top: 8 }}>
        <span className="label-tag">05</span>Documentar
      </span>
    </div>
  );
}

export default function Hero({ sectionRef, children }) {
  return (
    <section id="inicio" ref={sectionRef} className="hero" tabIndex={-1} aria-labelledby="hero-title">
      <div className="hero-grid-bg" aria-hidden="true" />
      {children}
      <div className="wrap hero-main">
        <div className="hero-copy">
          <p className="label">
            <span className="label-tag">01</span>Análise de Dados &amp; BI · Suporte de TI · Automação &amp; Web
          </p>
          <h1 id="hero-title" className="display">
            Suporte em TI com olhar de <span className="accent">dados</span>
          </h1>
          <p className="hero-lede">
            Sou Mateus, estudante de ADS em São Paulo. Trabalho com análise de dados, suporte de TI e automação. Resolvo o
            problema, provo que resolveu e documento a solução.
          </p>
          <div className="hero-actions">
            <a className="btn btn-primary" href="#projetos" data-crosshair-target>
              Ver projetos
            </a>
            <a className="btn" href="#contato" data-crosshair-target>
              Falar comigo
              <Icon icon={ArrowUpRight01Icon} size={15} />
            </a>
            <a className="btn" href={PROFILE.cv} download={PROFILE.cvName} data-crosshair-target>
              <Icon icon={Download04Icon} size={15} />
              Currículo
            </a>
          </div>
          <Flow />
        </div>

        <aside className="ticket" aria-labelledby="ticket-name" data-crosshair-target>
          <div className="ticket-head">
            <picture className="ticket-photo">
              <source type="image/avif" srcSet="/img/foto-440.avif 440w, /img/foto-880.avif 880w" sizes="72px" />
              <source type="image/webp" srcSet="/img/foto-440.webp 440w, /img/foto-880.webp 880w" sizes="72px" />
              <img src="/foto.jpg" alt={PROFILE.short} width="880" height="1100" fetchPriority="high" decoding="async" />
            </picture>
            <div>
              <p className="ticket-name" id="ticket-name">
                {PROFILE.name}
              </p>
              <p className="ticket-role">{PROFILE.role}</p>
            </div>
          </div>
          <dl>
            {PROFILE.facts.map(fact => (
              <div key={fact.k}>
                <dt>{fact.k}</dt>
                <dd className={fact.hl ? 'hl' : undefined}>{fact.v}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </div>

      <div className="wrap">
        <ul className="proof" aria-label="Números do portfólio">
          {PROOF.map(item => (
            <li key={item.label}>
              <b>
                {item.n}
                {item.unit ? <small>{item.unit}</small> : null}
              </b>
              <span>{item.label}</span>
            </li>
          ))}
        </ul>
        <ul className="tools" aria-label="Ferramentas do dia a dia">
          <li className="label" aria-hidden="true">
            Ferramentas <span className="label-tag">{String(TOOLS.length).padStart(2, '0')}</span>
          </li>
          {TOOLS.map(tool => (
            <li key={tool}>{tool}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
