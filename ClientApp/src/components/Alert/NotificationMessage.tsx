import { orIfEmpty } from '../../utils/orIfEmpty';
import { NotificationSeverity } from '../../storage/types';
import { AlertSuccess, AlertInfo, AlertWarning, AlertError } from '.';
import type { NotificationMessageProps } from './types';

interface AlertConfiguration {
  component: typeof AlertError;
  id: string;
  icon: string;
}

const errorAlert: AlertConfiguration = {
  component: AlertError,
  id: 'notif-error-message',
  icon: 'icon-warning',
};

const alertBySeverity: Partial<
  Record<NotificationSeverity, AlertConfiguration>
> = {
  [NotificationSeverity.Success]: {
    component: AlertSuccess,
    id: 'notif-success-message',
    icon: 'icon-tick',
  },
  [NotificationSeverity.Information]: {
    component: AlertInfo,
    id: 'notif-info-message',
    icon: 'icon-info',
  },
  [NotificationSeverity.Warning]: {
    component: AlertWarning,
    id: 'notif-warning-message',
    icon: 'icon-warning',
  },
  [NotificationSeverity.Error]: errorAlert,
};

/**
 * NotificationMessage Component
 *
 * A reusable notification message component that displays messages with different severity levels (success, information, warning, error).
 * This component handles the rendering of appropriate alert variants based on the severity prop and manages ARIA live announcements for accessibility.
 *
 * @param props
 * @returns {JSX.Element} Rendered notification message element
 *
 */

const NotificationMessage = (props: Readonly<NotificationMessageProps>) => {
  const {
    id,
    message,
    severity,
    canClose,
    onClose,
    role = severity === NotificationSeverity.Information ? 'status' : 'alert',
    ariaLive = severity === NotificationSeverity.Information ||
    severity === NotificationSeverity.Success ||
    severity === NotificationSeverity.Warning
      ? 'polite'
      : 'assertive',
  } = props;

  const severityConfig =
    alertBySeverity[severity ?? NotificationSeverity.Error] ?? errorAlert;
  const { component: AlertComponent, id: defaultId, icon } = severityConfig;

  return (
    <AlertComponent
      id={orIfEmpty(id, defaultId)}
      role={role}
      ariaLive={ariaLive}
      canClose={canClose}
      onClose={onClose}
    >
      <div className='d-flex justify-content-center justify-content-md-start mb-3 mb-md-0'>
        <div className='bgCircle mb-3 mb-sm-0 me-3'>
          <i className={icon} aria-hidden='true' />
        </div>
      </div>
      <div>{message}</div>
    </AlertComponent>
  );
};

export default NotificationMessage;
