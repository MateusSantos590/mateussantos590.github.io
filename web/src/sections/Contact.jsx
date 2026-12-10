import { ArrowUpRight01Icon, Copy01Icon, Download04Icon, Mail01Icon } from '@hugeicons/core-free-icons';
import Icon from '../components/Icon';
import { copyText } from '../hooks/actions';
import { PROFILE } from '../data/content';

const ext = { target: '_blank', rel: 'noopener noreferrer' };

export default function Contact() {
  return (
    <div className="wrap">
      <div className="orb" aria-hidden="true" />
      <div className="orb-core" aria-hidden="true" />
      <p className="label">
        <span className="label-tag">05</span>Contato
      </p>
      <h2 id="contato-title" className="display" style={{ marginTop: 20 }}>
        Vamos <span className="accent">conversar?</span>
      </h2>
      <p className="contact-sub">Tem uma vaga de estágio ou júnior em suporte ou dados? Vou gostar de saber mais.</p>
      <div className="contact-actions">
        <a className="btn btn-primary" href={`mailto:${PROFILE.email}`}>
          <Icon icon={Mail01Icon} size={15} />
          Enviar e-mail
        </a>
        <button className="btn" type="button" onClick={() => copyText(PROFILE.email, 'E-mail copiado')}>
          <Icon icon={Copy01Icon} size={15} />
          Copiar e-mail
        </button>
        <a className="btn" href={PROFILE.cv} download={PROFILE.cvName}>
          <Icon icon={Download04Icon} size={15} />
          Baixar currículo
        </a>
      </div>

      <ul className="contact-rows">
        <li>
          <a className="contact-row" href={`mailto:${PROFILE.email}`}>
            <small>E-mail</small>
            <span>{PROFILE.email}</span>
          </a>
        </li>
        <li>
          <a className="contact-row" href={PROFILE.linkedin} {...ext}>
            <small>Trajetória profissional</small>
            <span>
              LinkedIn <Icon icon={ArrowUpRight01Icon} size={14} />
            </span>
            <span className="sr-only">(abre em nova aba)</span>
          </a>
        </li>
        <li>
          <a className="contact-row" href={PROFILE.github} {...ext}>
            <small>Código e projetos</small>
            <span>
              GitHub <Icon icon={ArrowUpRight01Icon} size={14} />
            </span>
            <span className="sr-only">(abre em nova aba)</span>
          </a>
        </li>
      </ul>
    </div>
  );
}
