import { orIfEmpty } from '../../utils/orIfEmpty';
import { useFormContext, useWatch } from 'react-hook-form';
import { useMemo } from 'react';
import { AlertWarning } from '../../components/Alert';
import RhfHidableField from '../../components/forms/RhfHidableField';
import RhfSelectInput from '../../components/Inputs/RhfSelectInput';
import RhfTextAreaInput from '../../components/Inputs/RhfTextAreaInput';
import type { TAApplicationAndInstrumentProps } from './types';
import {
  type LookupResponse,
  type ApplicationAndInstrumentStepDto,
  PatternApprovalRequiredValues,
  type PatternApprovalRequiredValueOptions,
} from '../../api/web-api-client';
import {
  applicationTypes,
  newCertificateSubOptions,
  otherApprovalSubOptions,
  variationSubOptions,
} from './applicationOptions';
import type { SelectInputOption } from '../../components/Inputs/RhfSelectInput/types';
import RhfCheckboxGroup from '../../components/Inputs/RhfCheckboxGroup';
import AppLogger from '../../instrumentation/AppLogger';
import RhfCertificateNumberLookup from '../../components/Inputs/RhfCertificateNumberLookup';
import {
  Label as AriaLabel,
  RadioButton as AriaRadioButton,
  RadioField,
  RadioGroup,
} from 'react-aria-components';
import { useRhfFieldA11y } from '../../components/Inputs/useRhfFieldA11y';
import InstrumentInfoPanel from './instrumentInfoPanel';
import RhfTextInput from '../../components/Inputs/RhfTextInput';
import { sortList } from '../common/helperFunctions';
import SummaryDisplay from '../../components/SummaryDisplay';

const getSubOptionLabels = (
  value: string[] | string | undefined,
  options: { label: string; value: string }[],
) => {
  if (!value || (Array.isArray(value) && value.length === 0)) {
    return 'Not selected';
  }
  if (Array.isArray(value)) {
    return (
      value
        .map(
          (optionValue) =>
            options.find((option) => option.value === optionValue)?.label,
        )
        .filter(Boolean)
        .join(', ') || 'Not selected'
    );
  }
  return orIfEmpty(
    options.find((option) => option.value === value)?.label,
    'Not selected',
  );
};

type ApplicationType = (typeof applicationTypes)[number];

const ApplicationSubOptions = ({
  application,
  getName,
  isSummary,
}: Readonly<{
  application: ApplicationType;
  getName: (localName: string) => string;
  isSummary: boolean | undefined;
}>) => {
  return (
    <RhfHidableField name={getName(application.hideFieldName)}>
      <div
        id={`${application.key}-sub-options-group`}
        className='mb-0 ms-3 px-4 collapse fade show'
      >
        <div>
          <RhfCheckboxGroup
            legend='Select all that apply'
            name={getName(`${application.key}SubOptions`)}
            id={`q-${application.key}-sub-options`}
            containerClassName='mb-2'
            legendClassName='visually-hidden'
            className='checkbox-sm'
            isSummary={isSummary}
            supressFieldLevelMessages
            options={application.subOptions}
          />
        </div>
      </div>
    </RhfHidableField>
  );
};

interface ApplicationTypeSelectorProps {
  isSummary: boolean | undefined;
  getName: (localName: string) => string;
  selectedApplication: string | null;
  applicationType: PatternApprovalRequiredValues | undefined;
  selectedNewSubOptions: PatternApprovalRequiredValueOptions[] | undefined;
  selectedVariationSubOptions:
    | PatternApprovalRequiredValueOptions[]
    | undefined;
  selectedOtherSubOptions: PatternApprovalRequiredValueOptions[] | undefined;
  onApplicationTypeChange: () => void;
}

const ApplicationTypeSelector = ({
  isSummary,
  getName,
  selectedApplication,
  applicationType,
  selectedNewSubOptions,
  selectedVariationSubOptions,
  selectedOtherSubOptions,
  onApplicationTypeChange,
}: ApplicationTypeSelectorProps) => {
  const field = useRhfFieldA11y({ name: getName('patternApprovalType') });
  const selectedIndex = applicationTypes.findIndex(
    (application) => application.value === field.fieldValue,
  );
  const selectedKey = selectedIndex < 0 ? null : `application-${selectedIndex}`;

  if (isSummary) {
    return (
      <div className='container'>
        <div className='row mb-0'>
          <SummaryDisplay
            label='Application type'
            id='applicationType'
            as='p'
            value={
              applicationType
                ? orIfEmpty(
                    applicationTypes.find(
                      (application) => application.value === applicationType,
                    )?.label,
                    'Not selected',
                  )
                : 'Not selected'
            }
          />
          {applicationType === PatternApprovalRequiredValues.NewCertificate && (
            <SummaryDisplay
              label='Applying for'
              id='newCertificateSubOptions'
              as='ul'
              className='mb-0'
              value={getSubOptionLabels(
                selectedNewSubOptions,
                newCertificateSubOptions,
              )}
            />
          )}
          {applicationType === PatternApprovalRequiredValues.Variation && (
            <SummaryDisplay
              label='Applying for'
              id='variationSubOptions'
              as='ul'
              className='mb-0'
              value={getSubOptionLabels(
                selectedVariationSubOptions,
                variationSubOptions,
              )}
            />
          )}
          {applicationType === PatternApprovalRequiredValues.OtherApproval && (
            <SummaryDisplay
              label='Applying for'
              id='otherApprovalSubOptions'
              as='ul'
              className='mb-0'
              value={getSubOptionLabels(
                selectedOtherSubOptions,
                otherApprovalSubOptions,
              )}
            />
          )}
        </div>
      </div>
    );
  }

  return (
    <div className='container'>
      <div className='row mb-5'>
        <RadioGroup
          id='appl-selector'
          className='form-field-container'
          value={selectedKey}
          validationBehavior='aria'
          onBlur={field.onFieldBlur}
          onChange={(key) => {
            const index = Number(key.slice('application-'.length));
            const application = applicationTypes.at(index);
            if (!application) return;
            field.onFieldChange(application.value);
            onApplicationTypeChange();
          }}
        >
          <AriaLabel className='h4'>
            What type of application do you need?
          </AriaLabel>
          {applicationTypes.map((application) => (
            <div
              key={application.key}
              className={`card mb-1 border border-3 border-white ${selectedApplication === application.value ? 'selected-application' : ''}`}
            >
              <div className='card-body d-flex flex-column align-items-start p-0'>
                <RadioField
                  id={`radio-${application.id}`}
                  value={`application-${applicationTypes.indexOf(application)}`}
                  inputRef={
                    applicationTypes.indexOf(application) === 0
                      ? field.fieldRef
                      : null
                  }
                  className='radio-button form-field-container mb-0 w-100'
                >
                  <AriaRadioButton>
                    <span>{application.label}</span>
                  </AriaRadioButton>
                </RadioField>
                <ApplicationSubOptions
                  application={application}
                  getName={getName}
                  isSummary={isSummary}
                />
              </div>
            </div>
          ))}
        </RadioGroup>
      </div>
    </div>
  );
};

const toOption = (l: LookupResponse): SelectInputOption<string> => ({
  displayText: l.label ?? '',
  value: l.id ?? '',
});

const getInstrumentTypes = (
  values: LookupResponse[],
  parentId: string | undefined,
  isSummary: boolean | undefined,
) => {
  const hasParent = parentId !== undefined && parentId !== '';
  let matching: LookupResponse[] = [];
  if (hasParent) {
    matching = values.filter((l) => l.parentId === parentId);
  } else if (isSummary) {
    matching = values;
  }
  const [sorted, lastId] = sortList(
    matching.map(toOption),
    'No instrument',
    'displayText',
  );

  return { options: sorted, noInstrumentTypeId: lastId };
};

const OimlWarningPanel = () => (
  <AlertWarning className='d-flex' role='alert' ariaLive='assertive'>
    <div className='d-flex justify-content-center justify-content-md-start mb-3 mb-md-0'>
      <div className='bgCircle me-3'>
        <i className='icon-warning' aria-hidden='true' />
      </div>
    </div>
    <div>
      <p className='mb-3'>
        <strong>{'Warning:'}</strong> OIML certificates apply only to specific
        instrument types:
      </p>
      <ul>
        <li>Continuous totalising automatic weighing instruments</li>
        <li>Non-automatic weighing instruments</li>
      </ul>
      <p className='mb-0'>
        You may keep this option selected, but the pattern approval examiner
        could remove it during assessment.
      </p>
    </div>
  </AlertWarning>
);

// Lookup values are loaded in the parent component and live in the form
// values, so they are read from there without separate API calls. The form
// starts with an empty step while the controller loads the saved values, so the
// controls stay empty until both lookup responses arrive; the categories,
// types and disabled flag then follow from the form fields and are derived
// here instead of synced into state from an effect.
const useInstrumentSelection = (
  getName: (localName: string) => string,
  isSummary: boolean | undefined,
) => {
  const { setValue, resetField } =
    useFormContext<ApplicationAndInstrumentStepDto>();
  const instrumentType = useWatch({ name: getName('instrumentType') }) as
    | string
    | undefined;
  const instrumentCategory = useWatch({
    name: getName('instrumentCategory'),
  }) as string | undefined;
  const typeLookup = useWatch({ name: getName('instrumentTypeLookup') }) as
    | LookupResponse[]
    | undefined;
  const categoryLookup = useWatch({
    name: getName('instrumentCategoryLookup'),
  }) as LookupResponse[] | undefined;

  const sortedCategories = useMemo(() => {
    if (categoryLookup === undefined || typeLookup === undefined) {
      return undefined;
    }
    try {
      const [sorted, lastId] = sortList(
        categoryLookup,
        'No measurement',
        'label',
      );
      return {
        categories: sorted,
        noInstrumentCategoryId: lastId,
        types: typeLookup,
      };
    } catch (e) {
      AppLogger.error('Failed to retrieve look ups', e as Error);
      return undefined;
    }
  }, [categoryLookup, typeLookup]);

  const typesAreListed = instrumentType !== undefined || isSummary === true;
  const instrumentTypesSelected =
    sortedCategories !== undefined && typesAreListed
      ? getInstrumentTypes(
          sortedCategories.types,
          instrumentCategory,
          isSummary,
        ).options
      : [];
  const isInstrumentTypeDisabled =
    sortedCategories !== undefined &&
    typesAreListed &&
    !isSummary &&
    instrumentCategory === sortedCategories.noInstrumentCategoryId;

  // `sortList` read every `label` to order these categories, so a missing
  // label cannot reach this point.
  const instrumentCategoryOptions: SelectInputOption<string>[] = (
    sortedCategories?.categories ?? []
  ).map((l) => ({ displayText: String(l.label), value: l.id ?? '' }));

  const onInstrumentCategoryChange = (categoryId: string) => {
    const typeName = getName('instrumentType');
    // Clears the value and untouches the field (setValue('') then resetField touched): untouch
    // the field but keep its saved baseline, dirty state and error, then clear
    // the value so it still reads as changed (the unsaved-changes prompt relies
    // on that). "No measurement" then applies the "no instrument" default.
    resetField(typeName as 'instrumentType', {
      keepDirty: true,
      keepError: true,
    });
    setValue(typeName as 'instrumentType', '', { shouldDirty: true });
    if (
      typeLookup !== undefined &&
      categoryId === sortedCategories?.noInstrumentCategoryId
    ) {
      const { noInstrumentTypeId } = getInstrumentTypes(
        typeLookup,
        categoryId,
        isSummary,
      );
      setValue(typeName as 'instrumentType', noInstrumentTypeId, {
        shouldDirty: true,
      });
    }
  };

  return {
    instrumentCategory,
    instrumentType,
    instrumentCategoryOptions,
    instrumentTypesSelected,
    isInstrumentTypeDisabled,
    onInstrumentCategoryChange,
  };
};

const ApplicationSummaryField = ({
  name,
  isSummary,
}: Readonly<{ name: string; isSummary: boolean | undefined }>) => (
  <RhfTextAreaInput
    label='Summary of application'
    name={name}
    inlineHelp='To help NMI process your request, briefly describe why you are submitting this application'
    rows={3}
    maxCharacters={500}
    isSummary={isSummary}
  />
);

/** Renders the type approval application and instrument details form. */
const ApplicationAndInstrument = (
  props: Readonly<TAApplicationAndInstrumentProps>,
) => {
  const { isSummary, name } = props;
  const getName = (localName: string) =>
    name ? `${name}.${localName}` : localName;
  const {
    reset,
    formState: { submitCount },
  } = useFormContext<ApplicationAndInstrumentStepDto>();
  const patternApprovalType = useWatch({
    name: getName('patternApprovalType'),
  }) as PatternApprovalRequiredValues | undefined;
  // The saved step values default the application type to a new certificate
  // when they load, so the selected application is just the field value.
  const selectedApplication: string = orIfEmpty(
    patternApprovalType,
    PatternApprovalRequiredValues.NewCertificate,
  );
  const {
    instrumentCategory,
    instrumentType,
    instrumentCategoryOptions,
    instrumentTypesSelected,
    isInstrumentTypeDisabled,
    onInstrumentCategoryChange,
  } = useInstrumentSelection(getName, isSummary);

  const newSubOptions = useWatch({ name: getName('newSubOptions') }) as
    | PatternApprovalRequiredValueOptions[]
    | undefined;
  const varSubOptions = useWatch({ name: getName('varSubOptions') }) as
    | PatternApprovalRequiredValueOptions[]
    | undefined;
  const othSubOptions = useWatch({ name: getName('othSubOptions') }) as
    | PatternApprovalRequiredValueOptions[]
    | undefined;

  // The radio has already written the chosen type to the form when this runs.
  const onApplicationTypeChange = () => {
    if (submitCount > 0) {
      // A reset with empty errors and touched after a failed submit
      // also put every value back to its loaded one, not just the errors and
      // touched state, so this reset does the same.
      reset();
    }
  };

  return (
    <>
      <div className='row'>
        <ApplicationTypeSelector
          isSummary={isSummary}
          getName={getName}
          selectedApplication={selectedApplication}
          applicationType={patternApprovalType}
          selectedNewSubOptions={newSubOptions}
          selectedVariationSubOptions={varSubOptions}
          selectedOtherSubOptions={othSubOptions}
          onApplicationTypeChange={onApplicationTypeChange}
        />
      </div>
      {/* NEW application content panel based on above Radio/Checkbox selections  */}
      <RhfHidableField name={getName('isApplNewHide')}>
        <div className={isSummary ? 'row' : 'row mb-2'}>
          <h2 className={isSummary ? 'h5 my-3' : 'h4'}>Instrument details</h2>
          <RhfSelectInput
            name={getName('instrumentCategory')}
            label='Select the category of your instrument'
            options={instrumentCategoryOptions}
            onChange={onInstrumentCategoryChange}
            isSummary={isSummary}
            addBlank
          />
          <RhfSelectInput
            name={getName('instrumentType')}
            label='Select the type of your instrument'
            options={instrumentTypesSelected}
            isSummary={isSummary}
            readOnly={isInstrumentTypeDisabled}
            addBlank
          />
        </div>
        {/*  TO DO - Info panel conditions */}
        {!isSummary && (
          // Inside a !isSummary guard, so the summary arm of a ternary here is dead.
          <div className='row mb-2'>
            <div className='col col-md-12'>
              <InstrumentInfoPanel
                name='InstrumentInfo'
                selectedInstrumentCategoryId={instrumentCategory}
                selectedInstrumentTypeId={instrumentType}
                isNewCustomer={false}
              />
            </div>
            <div className='col col-md-12'>
              <RhfHidableField name={getName('isApplOIMLHide')}>
                <OimlWarningPanel />
              </RhfHidableField>
            </div>
          </div>
        )}
        {/* TBC Conditional display only after 2nd drop down is selected/changed */}
        <RhfHidableField name={getName('isApplNewInstrumentHide')}>
          <div className={isSummary ? 'row' : 'row mb-4'}>
            <RhfTextInput
              label='Instrument make (optional)'
              name={getName('make')}
              // inlineHelp='To help NMI process your request, briefly describe why you are submitting this application'
              isSummary={isSummary}
            />
            <RhfTextInput
              label='Model (optional)'
              name={getName('model')}
              // inlineHelp='To help NMI process your request, briefly describe why you are submitting this application'
              isSummary={isSummary}
            />
            <ApplicationSummaryField
              name={getName('summary')}
              isSummary={isSummary}
            />
          </div>
        </RhfHidableField>
      </RhfHidableField>
      {/* TO DO Variation content panel based on above Radio/Checkbox selections  */}
      <RhfHidableField name={getName('isApplVariationHide')}>
        <div className={isSummary ? 'row' : 'row mb-4'}>
          <h2 className={isSummary ? 'h5 my-3' : 'visually-hidden'}>
            Variation details
          </h2>
          <RhfCertificateNumberLookup
            name={getName('certificateNumber')}
            idName={getName('certificateNumberId')}
            label='Certificate number'
            // placeholder='Enter the certificate number'
            inlineHelp='For example: 5/6A/91B'
            optionsFieldName='lookupName'
            parentName='id'
            isSummary={isSummary}
          />
          <ApplicationSummaryField
            name={getName('summary')}
            isSummary={isSummary}
          />
        </div>
      </RhfHidableField>
      {/* TO DO Other content panel based on above Radio/Checkbox selections  */}
      <RhfHidableField name={getName('isApplOtherHide')}>
        <div className={isSummary ? 'row' : 'row mb-4'}>
          <h2 className={isSummary ? 'h5 my-3' : 'visually-hidden'}>
            Other options detail
          </h2>
          <RhfCertificateNumberLookup
            name={getName('certificateNumber')}
            idName={getName('certificateNumberId')}
            label='Certificate number (optional)'
            // placeholder='Enter the certificate number'
            inlineHelp='For example: 5/6A/91B'
            optionsFieldName='lookupName'
            isSummary={isSummary}
          />
          <ApplicationSummaryField
            name={getName('summary')}
            isSummary={isSummary}
          />
        </div>
      </RhfHidableField>
    </>
  );
};

export default ApplicationAndInstrument;
