import { ArrowUpRight01Icon } from '@hugeicons/core-free-icons';
import Icon from '../components/Icon';
import SectionHead from './SectionHead';
import { CERTS, SKILLS } from '../data/content';

const MONTHS = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];
const formatDate = iso => {
  const [y, m, d] = iso.split('-');
  return `${d} ${MONTHS[Number(m) - 1]} ${y}`;
};
const totalHours = CERTS.reduce((sum, c) => sum + c.hours, 0);

export default function Stack() {
  return (
    <div className="wrap">
      <SectionHead
        index="04"
        label="Stack & certificações"
        id="stack-title"
        sub="Competências agrupadas por área. O que ainda estou aprendendo aparece como tal."
      >
        Ferramentas que <span className="accent">eu uso</span>
      </SectionHead>

      <div className="skills">
        {SKILLS.map((group, i) => (
          <section key={group.domain} className="card skill" aria-labelledby={`skill-${i}`} data-reveal>
            <h3 id={`skill-${i}`}>
              <span className="label-tag num" aria-hidden="true">
                {String(i + 1).padStart(2, '0')}
              </span>
              {group.domain}
            </h3>
            <ul className="tags">
              {group.items.map(item => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        ))}
      </div>
      <p className="lang-note">Redes e sistemas em formação · Inglês intermediário (B1)</p>

      <div className="certs">
        <div className="certs-head" data-reveal>
          <h3 id="certs-title">Certificações</h3>
          <p className="certs-sum tabular">
            {CERTS.length} certificados · {totalHours} horas · todos verificáveis online
          </p>
        </div>
        <ul className="cert-list" aria-labelledby="certs-title">
          {CERTS.map(cert => (
            <li key={cert.title} className="cert">
              <span className="cert-org">{cert.org}</span>
              <span>
                <span className="cert-title">{cert.title}</span>
                {cert.key ? (
                  <span className="cert-key">
                    Chave de validação: <code>{cert.key}</code>
                  </span>
                ) : null}
              </span>
              <time dateTime={cert.date}>{formatDate(cert.date)}</time>
              <span className="cert-h tabular">{cert.hours} h</span>
              <a
                className="link-arrow"
                href={cert.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Verificar certificado ${cert.title} (abre em nova aba)`}
              >
                Verificar
                <Icon icon={ArrowUpRight01Icon} size={14} />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
