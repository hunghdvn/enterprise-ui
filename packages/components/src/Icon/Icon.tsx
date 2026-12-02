import { SvgIcon } from './SvgIcon';
import { ICONS } from './icons';
import type { IconProps } from './types';

export function Icon({ name, ...props }: IconProps) {
  return <SvgIcon {...props}>{ICONS[name]}</SvgIcon>;
}
