import { Download04Icon } from '@hugeicons/core-free-icons';
import Icon from './Icon';
import { PROFILE } from '../data/content';

export default function Topbar() {
  return (
    <header className="topbar">
      <div className="wrap topbar-inner">
        <a className="brand" href="#inicio" aria-label={`${PROFILE.short}, voltar ao início`}>
          <span className="brand-mark" aria-hidden="true">{PROFILE.initials}</span>
          {PROFILE.short}
        </a>
        <p className="status">
          <span className="status-dot" aria-hidden="true" />
          Disponível para estágio e júnior
        </p>
        <a className="btn" href={PROFILE.cv} download={PROFILE.cvName}>
          <Icon icon={Download04Icon} size={15} />
          Currículo
        </a>
      </div>
    </header>
  );
}
