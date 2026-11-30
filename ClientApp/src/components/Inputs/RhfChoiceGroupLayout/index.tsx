import Row from 'react-bootstrap/Row';
import Form from 'react-bootstrap/Form';
import Col from 'react-bootstrap/Col';
import type { ReactNode } from 'react';
import Details from '../../forms/Details';
import { omitUndefined } from '../../../utils/omitUndefined';
import type { RhfFieldA11yResult } from '../useRhfFieldA11y';

type ChoiceGroupA11y = Pick<
  RhfFieldA11yResult,
  'describedBy' | 'helpId' | 'validationMessageId' | 'errorMessage'
>;

interface RhfChoiceGroupLayoutProps<T> {
  name: string;
  legend: string;
  legendId: string;
  legendClassName?: string | undefined;
  role?: 'radiogroup' | undefined;
  fieldA11y: ChoiceGroupA11y;
  inlineHelp?: ReactNode;
  inlineHelpTitle?: ReactNode;
  containerClassName: string;
  displayHorizontally?: boolean | undefined;
  options: readonly T[];
  optionKey: (option: T) => string;
  renderOption: (option: T, index: number) => ReactNode;
}

const RhfChoiceGroupLayout = <T,>(
  props: Readonly<RhfChoiceGroupLayoutProps<T>>,
) => {
  const {
    name,
    legend,
    legendId,
    legendClassName,
    role,
    fieldA11y,
    inlineHelp,
    inlineHelpTitle,
    containerClassName,
    displayHorizontally,
    options,
    optionKey,
    renderOption,
  } = props;

  return (
    <fieldset
      data-testid={`fs-${legendId}`}
      role={role}
      aria-describedby={fieldA11y.describedBy}
      aria-invalid={fieldA11y.errorMessage ? true : undefined}
    >
      <legend id={legendId} className={legendClassName}>
        {legend}
      </legend>
      <Form.Group
        id={name}
        className={`form-field-container ${containerClassName}`}
        tabIndex={-1}
      >
        {inlineHelp && !inlineHelpTitle ? (
          <Form.Text as='p' id={fieldA11y.helpId} className='contextual-help'>
            {inlineHelp}
          </Form.Text>
        ) : null}
        {inlineHelp && inlineHelpTitle ? (
          <Details
            {...omitUndefined({ id: fieldA11y.helpId })}
            title={inlineHelpTitle}
            inlineHelp={inlineHelp}
          />
        ) : null}
        {displayHorizontally ? (
          <Row>
            {options.map((option, index) => (
              <Col key={optionKey(option)}>{renderOption(option, index)}</Col>
            ))}
          </Row>
        ) : (
          options.map((option, index) => (
            <div key={optionKey(option)}>{renderOption(option, index)}</div>
          ))
        )}
        {fieldA11y.errorMessage ? (
          <Form.Control.Feedback
            type='invalid'
            id={fieldA11y.validationMessageId}
            className='form-validation-message'
          >
            {fieldA11y.errorMessage}
          </Form.Control.Feedback>
        ) : null}
      </Form.Group>
    </fieldset>
  );
};

export default RhfChoiceGroupLayout;
