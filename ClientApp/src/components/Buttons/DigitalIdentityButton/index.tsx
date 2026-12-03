import type { ComponentProps, ReactNode } from 'react';
import { Link } from 'react-router';
import DICoatOfArms from '../../../assets/DI_CoatOfArms.svg';
import { getButtonClassName } from '../buttonClassName';

export interface DigitalIdentityButtonProps {
  to: ComponentProps<typeof Link>['to'];
  children: ReactNode;
  className?: string;
}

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
