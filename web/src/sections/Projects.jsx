import { lazy, Suspense, useRef } from 'react';
import { ArrowUpRight01Icon } from '@hugeicons/core-free-icons';
import { CROSSHAIR, POINTER_FINE } from '../data/crosshair';
import useMediaQuery from '../hooks/useMediaQuery';
import Icon from '../components/Icon';
import SectionHead from './SectionHead';
import { FEATURED, OTHER_PROJECTS, PROFILE } from '../data/content';

const Crosshair = lazy(() => import('../components/reactbits/Crosshair'));

const ext = { target: '_blank', rel: 'noopener noreferrer' };

function Extra({ project }) {
  if (project.metrics) {
    return (
      <ul className="metrics" aria-label="Resultados medidos">
        {project.metrics.map(m => (
          <li key={m.label}>
            <b>
              {m.n}
              {m.unit ? <small>{m.unit}</small> : null}
            </b>
            <span>{m.label}</span>
          </li>
        ))}
      </ul>
    );
  }
  if (project.image) {
    const { avif, webp, jpg, w, h, alt } = project.image;
    // Card tem ~340px no desktop (3 colunas) e quase a largura da tela abaixo de 1025px.
    const sizes = '(min-width: 1025px) 340px, (min-width: 861px) 44vw, 92vw';
    return (
      <picture className="shot">
        <source srcSet={avif} sizes={sizes} type="image/avif" />
        <source srcSet={webp} sizes={sizes} type="image/webp" />
        <img src={jpg} alt={alt} width={w} height={h} loading="lazy" decoding="async" />
      </picture>
    );
  }
  if (project.id === 'troubleshooting') {
    return (
      <div className="doc" lang="pt-BR" role="group" aria-label="Trecho do guia KB-08">
        <p className="doc-path">
          <span>guias/kb-08-ip-169-254.md</span>
          <span>DHCP</span>
        </p>
        <p className="doc-title">KB-08: Endereço IPv4 169.254.x.x</p>
        <p>
          O computador pediu um endereço à rede, ninguém respondeu, e ele inventou um sozinho (<code>169.254.x.x</code>).
        </p>
      </div>
    );
  }
  return null;
}

function ProjectCard({ project }) {
  const titleId = `proj-${project.id}`;
  return (
    <article className={`card card--${project.id}`} aria-labelledby={titleId} data-crosshair-target data-reveal>
      <div className="card-meta">
        <span className="card-cat">{project.cat}</span>
        <span className="card-num num">{project.num}</span>
      </div>
      <h3 id={titleId}>{project.title}</h3>
      <div className="card-body">
        <dl className="psr">
          <div>
            <dt>Problema</dt>
            <dd>{project.problem}</dd>
          </div>
          <div>
            <dt>Solução</dt>
            <dd>{project.solution}</dd>
          </div>
          <div>
            <dt>Resultado</dt>
            <dd>{project.result}</dd>
          </div>
        </dl>
      </div>
      <Extra project={project} />
      <ul className="tags" aria-label="Stack utilizada">
        {project.stack.map(s => (
          <li key={s}>{s}</li>
        ))}
      </ul>
      <div className="card-links">
        {project.links.map(link => (
          <a
            key={link.href}
            className={`btn${link.primary ? ' btn-primary' : ''}`}
            href={link.href}
            {...ext}
            aria-label={`${link.label}: ${project.title} (abre em nova aba)`}
          >
            {link.label}
            <Icon icon={ArrowUpRight01Icon} size={14} />
          </a>
        ))}
      </div>
    </article>
  );
}

export default function Projects() {
  // A media query é lida aqui, não no App: veja o comentário em App.jsx.
  const crosshair = useMediaQuery(POINTER_FINE);
  // O canvas cobre só a grade de cards, não a seção inteira: menos memória em telas 2x.
  const zoneRef = useRef(null);
  return (
    <div className="wrap">
      <SectionHead
        index="02"
        label="Projetos"
        id="projetos-title"
        sub="Do diagnóstico de problemas à análise de dados, com código e documentação abertos no GitHub."
      >
        Projetos que mostram <span className="accent">como eu penso</span>
      </SectionHead>

      <div className="bento-zone" ref={zoneRef}>
        {crosshair ? (
          <Suspense fallback={null}>
            <Crosshair containerRef={zoneRef} {...CROSSHAIR} />
          </Suspense>
        ) : null}
        <div className="bento">
        {FEATURED.map(project => (
          <ProjectCard key={project.id} project={project} />
        ))}
        </div>
      </div>

      <div className="others">
        <h3>Outros projetos</h3>
        <ul className="index">
          {OTHER_PROJECTS.map(p => (
            <li key={p.href}>
              <a href={p.href} {...ext} data-crosshair-target>
                <span className="index-name">{p.name}</span>
                <span className="index-desc">{p.desc}</span>
                <span className="index-stack">{p.stack}</span>
                <Icon icon={ArrowUpRight01Icon} size={16} />
                <span className="sr-only">(abre em nova aba)</span>
              </a>
            </li>
          ))}
        </ul>
        <a className="link-arrow more" href={PROFILE.repos} {...ext}>
          Ver todos os repositórios
          <Icon icon={ArrowUpRight01Icon} size={14} />
          <span className="sr-only">(abre em nova aba)</span>
        </a>
      </div>
    </div>
  );
}
