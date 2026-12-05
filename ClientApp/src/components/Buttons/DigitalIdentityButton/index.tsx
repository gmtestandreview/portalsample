import type { ComponentProps, ReactNode } from 'react';
import { Link } from 'react-router';
import DICoatOfArms from '../../../assets/DI_CoatOfArms.svg';
import { getButtonClassName } from '../buttonClassName';

export interface DigitalIdentityButtonProps {
  /** Route destination opened by the link. */
  to: ComponentProps<typeof Link>['to'];
  /** Visible action label displayed beside the government coat of arms. */
  children: ReactNode;
  /** Additional CSS classes applied to the link. */
  className?: string;
}

/** Links to a portal route using the digital identity button treatment. */
const DigitalIdentityButton = ({
  to,
  children,
  className = '',
}: Readonly<DigitalIdentityButtonProps>) => {
  const linkClassName = getButtonClassName(
    'nmi-secondary',
    ['btn-digitalidentity', className].filter(Boolean).join(' '),
  );

  return (
    <Link to={to} className={linkClassName}>
      <span>
        <img
          src={DICoatOfArms}
          alt='Australian Government Coat of Arms'
          className='me-3'
        />
      </span>
      <span className='align-self-center'>{children}</span>
    </Link>
  );
};

export default DigitalIdentityButton;
