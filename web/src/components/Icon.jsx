import { HugeiconsIcon } from '@hugeicons/react';

// Ícone decorativo padrão. O texto ao lado (ou aria-label do botão) dá o nome acessível.
export default function Icon({ icon, size = 16, strokeWidth = 1.6, ...rest }) {
  return <HugeiconsIcon icon={icon} size={size} strokeWidth={strokeWidth} aria-hidden="true" focusable="false" {...rest} />;
}
