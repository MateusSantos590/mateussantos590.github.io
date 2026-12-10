import { useMemo } from 'react';
import {
  Copy01Icon,
  Folder01Icon,
  GithubIcon,
  Home01Icon,
  Layers01Icon,
  Linkedin01Icon,
  Mail01Icon,
  UserIcon
} from '@hugeicons/core-free-icons';
import Dock from './reactbits/Dock';
import Icon from './Icon';
import useMediaQuery from '../hooks/useMediaQuery';
import useScrollSpy from '../hooks/useScrollSpy';
import { copyText, goToSection, openExternal } from '../hooks/actions';
import { NAV, PROFILE } from '../data/content';

const NAV_ICONS = {
  inicio: Home01Icon,
  projetos: Folder01Icon,
  sobre: UserIcon,
  stack: Layers01Icon,
  contato: Mail01Icon
};

const IDS = NAV.map(item => item.id);

// Tema do Dock alinhado aos tokens do site (sobrescreve as variáveis do tema escuro).
const DOCK_TOKENS = {
  '--dock-panel': 'rgba(17, 17, 17, 0.72)',
  '--dock-panel-edge': 'rgba(255, 255, 255, 0.09)',
  '--dock-panel-highlight': 'rgba(255, 255, 255, 0.06)',
  '--dock-tile': 'linear-gradient(180deg, #1f1f1f 0%, #141414 100%)',
  '--dock-tile-edge': 'rgba(255, 255, 255, 0.08)',
  '--dock-tile-highlight': 'rgba(255, 255, 255, 0.08)',
  '--dock-ink': '#ededed',
  '--dock-label': '#181818',
  '--dock-label-ink': '#ededed',
  '--dock-dot': '#f5a524',
  '--dock-separator': 'rgba(255, 255, 255, 0.14)',
  '--dock-menu': 'rgba(24, 24, 24, 0.9)',
  '--dock-menu-edge': 'rgba(255, 255, 255, 0.12)',
  '--dock-menu-ink': '#ededed',
  '--dock-menu-muted': 'rgba(237, 237, 237, 0.5)'
};

export default function Navigation() {
  const active = useScrollSpy(IDS);
  const fine = useMediaQuery('(hover: hover) and (pointer: fine)');
  const narrow = useMediaQuery('(max-width: 520px)');

  const items = useMemo(() => {
    const sections = NAV.map(item => ({
      label: item.label,
      icon: <Icon icon={NAV_ICONS[item.id]} size={20} />,
      active: active === item.id,
      className: active === item.id ? 'is-active' : '',
      onClick: () => goToSection(item.id)
    }));
    return [
      ...sections,
      { separator: true },
      {
        label: 'GitHub',
        icon: <Icon icon={GithubIcon} size={20} />,
        onClick: () => openExternal(PROFILE.github),
        menu: [
          { label: 'Abrir perfil', onClick: () => openExternal(PROFILE.github) },
          { label: 'Todos os repositórios', onClick: () => openExternal(PROFILE.repos) },
          { separator: true },
          { label: 'Copiar link do perfil', onClick: () => copyText(PROFILE.github, 'Link do GitHub copiado') }
        ]
      },
      {
        label: 'LinkedIn',
        icon: <Icon icon={Linkedin01Icon} size={20} />,
        onClick: () => openExternal(PROFILE.linkedin),
        menu: [
          { label: 'Abrir perfil', onClick: () => openExternal(PROFILE.linkedin) },
          { label: 'Copiar link do perfil', onClick: () => copyText(PROFILE.linkedin, 'Link do LinkedIn copiado') }
        ]
      },
      {
        label: 'Copiar e-mail',
        icon: <Icon icon={Copy01Icon} size={20} />,
        onClick: () => copyText(PROFILE.email, 'E-mail copiado'),
        menu: [
          { label: 'Copiar e-mail', onClick: () => copyText(PROFILE.email, 'E-mail copiado') },
          { label: 'Escrever e-mail', onClick: () => (window.location.href = `mailto:${PROFILE.email}`) },
          { separator: true },
          { label: 'Baixar currículo (PDF)', onClick: () => openExternal(PROFILE.cv) }
        ]
      }
    ];
  }, [active]);

  return (
    <nav className="dock-layer" aria-label="Navegação principal">
      <Dock
        items={items}
        position="bottom"
        theme="dark"
        baseItemSize={narrow ? 40 : 44}
        magnification={fine ? 62 : narrow ? 40 : 44}
        distance={fine ? 140 : 1}
        panelHeight={narrow ? 52 : 58}
        gap={narrow ? 4 : 6}
        roundness={0.45}
        accentColor="#f5a524"
        style={DOCK_TOKENS}
      />
    </nav>
  );
}
