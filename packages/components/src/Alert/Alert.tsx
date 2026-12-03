import type { ComponentType } from 'react';
import {
  AlertCircleIcon,
  AlertTriangleIcon,
  CheckCircleIcon,
  InfoIcon,
  XIcon,
} from '../Icon/icons';
import type { IconComponentProps } from '../Icon/types';
import { cx } from '../internal/cx';
import { isPresent } from '../internal/isPresent';
import styles from './Alert.module.css';
import type { AlertProps, AlertTone } from './types';

const TONE_ICONS: Record<AlertTone, ComponentType<IconComponentProps>> = {
  info: InfoIcon,
  success: CheckCircleIcon,
  warning: AlertTriangleIcon,
  danger: AlertCircleIcon,
};
const ROLES: Record<AlertTone, 'alert' | 'status'> = {
  info: 'status',
  success: 'status',
  warning: 'alert',
  danger: 'alert',
};

export function Alert({
  tone = 'info',
  title,
  children,
  onDismiss,
  dismissLabel = 'Đóng thông báo',
  className = '',
  ...rest
}: AlertProps) {
  // Prototype keys ('constructor', …) are not entries in the tone maps; the icon
  // and the role must fall back together so React never sees a function in
  // `role`.
  const hasTone = Object.prototype.hasOwnProperty.call(ROLES, tone);
  const ToneIcon = hasTone ? TONE_ICONS[tone] : InfoIcon;
  const role = hasTone ? ROLES[tone] : 'status';

  return (
    <div role={role} data-tone={tone} className={cx(styles.alert, className)} {...rest}>
      <span className={styles.icon} aria-hidden="true">
        <ToneIcon size={16} />
      </span>
      <div className={styles.body}>
        {isPresent(title) && <span className={styles.title}>{title}</span>}
        {isPresent(children) && <div className={styles.message}>{children}</div>}
      </div>
      {onDismiss && (
        <button
          type="button"
          className={styles.close}
          onClick={onDismiss}
          aria-label={dismissLabel}
        >
          <XIcon size={14} />
        </button>
      )}
    </div>
  );
}
