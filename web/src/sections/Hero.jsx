import { ArrowUpRight01Icon, Download04Icon } from '@hugeicons/core-free-icons';
import Icon from '../components/Icon';
import { METHOD, PROFILE, PROOF, TOOLS } from '../data/content';

// Cartão do método (decorativo): os 5 passos, com o passo 3 em andamento.
function MethodCard() {
  return (
    <div className="method-card" aria-hidden="true">
      <div className="method-card-head">
        <span className="label">Como resolvo um chamado</span>
        <span className="method-card-status">Isolando a causa…</span>
      </div>
      <ol className="method-card-steps">
        {METHOD.map((step, i) => (
          <li key={step.t} className={i === 2 ? 'is-live' : undefined}>
            <span className="num">{String(i + 1).padStart(2, '0')}</span>
            {step.t}
          </li>
        ))}
      </ol>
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
        </div>

        <div className="hero-side">
          <MethodCard />
          <aside className="ticket" aria-labelledby="ticket-name" data-crosshair-target>
          <div className="ticket-head">
            <picture className="ticket-photo">
              <source type="image/avif" srcSet="/img/foto-160.avif 160w, /img/foto-440.avif 440w" sizes="72px" />
              <source type="image/webp" srcSet="/img/foto-160.webp 160w, /img/foto-440.webp 440w" sizes="72px" />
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
      </div>

      <div className="wrap">
        <ul className="proof" style={{ '--proof-cols': PROOF.length }} aria-label="Números do portfólio">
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
