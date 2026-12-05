import { discardToSignOut } from '../../common/accountContactWizardProps';
import { createContactWizardStepProps } from '../contactWizardStepProps';

export default createContactWizardStepProps({
  bannerTitle: 'Create portal account',
  discard: discardToSignOut,
});
