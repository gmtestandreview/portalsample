import type { StandardPathwayFooterProps } from './types';
import DICoatOfArms from '../../../assets/DI_CoatOfArms.svg';

const DigitalIdentityFooter = (props: Readonly<StandardPathwayFooterProps>) => {
  const { linkDescription } = props;
  return (
    <span className='standard-pathway-footer'>
      <img
        src={DICoatOfArms}
        alt='Australian Government Coat of Arms'
        className='standard-pathway-icon-spacer digital-identity'
      />
      <span>{linkDescription}</span>
    </span>
  );
};

export default DigitalIdentityFooter;
