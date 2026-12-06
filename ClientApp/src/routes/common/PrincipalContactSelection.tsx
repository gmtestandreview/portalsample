import type { ReactNode } from 'react';
import RhfRadioButtonGroup from '../../components/Inputs/RhfRadioButtonGroup';

const MyContactInstructions = () => (
  <>
    To update your contact details go to
    <br />
    Dashboard &gt;
    {'  Settings menu '}
    <i className='icon-settings me-1' />
    &gt;
    {' My contact details '}
  </>
);

const OtherContactInstructions = () => (
  <>
    Enter the contact details of another person. Please ensure this person has
    access to the NMI Services portal for the organisation to progress the
    request.
  </>
);

export const ContactSelectionHelp = () => (
  <div className='text-small'>
    For the following options:
    <ul>
      <li>
        Use my contact details
        <br />
        <MyContactInstructions />
      </li>
      <li>
        A different contact person
        <br />
        <OtherContactInstructions />
      </li>
    </ul>
  </div>
);

type PrincipalContactSelectionProps = Readonly<{
  /** React Hook Form field name for the principal-contact choice. */
  name: string;
  /** Base DOM identifier used to associate the radio group with its label. */
  id: string;
  /** Prefix used to create stable identifiers for the radio options. */
  optionIdPrefix: string;
  /** Accessible legend describing the contact choice. */
  legend: string;
  /** Current contact details shown beside the option to use them. */
  currentContactDetails: ReactNode;
  /** Renders the selection as a read-only summary when true. */
  isSummary?: boolean;
}>;

/** Renders the shared principal-contact choice and its explanatory help. */
const PrincipalContactSelection = ({
  name,
  id,
  optionIdPrefix,
  legend,
  currentContactDetails,
  isSummary,
}: PrincipalContactSelectionProps) => (
  <RhfRadioButtonGroup
    legend={legend}
    name={name}
    id={id}
    inlineHelpTitle="What's this?"
    inlineHelp={<ContactSelectionHelp />}
    isSummary={isSummary}
    options={[
      {
        label: 'Use my contact details',
        descriptor: (
          <>
            <span className='body-mini-text'>{currentContactDetails}</span>
            <span className='body-mini-text' aria-hidden='true'>
              <MyContactInstructions />
            </span>
          </>
        ),
        value: 'Yes',
        id: `${optionIdPrefix}-Yes`,
      },
      {
        label: 'A different contact person',
        descriptor: (
          <span className='body-mini-text' aria-hidden='true'>
            <OtherContactInstructions />
          </span>
        ),
        value: 'No',
        id: `${optionIdPrefix}-No`,
      },
    ]}
  />
);

export default PrincipalContactSelection;
