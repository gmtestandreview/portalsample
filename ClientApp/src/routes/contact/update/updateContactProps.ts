import { discardToHome } from '../../common/accountContactWizardProps';
import { createContactWizardStepProps } from '../contactWizardStepProps';

export default createContactWizardStepProps({
  bannerTitle: 'My contact details',
  discard: discardToHome,
});
