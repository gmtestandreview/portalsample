import Row from 'react-bootstrap/Row';
import Form from 'react-bootstrap/Form';
import Col from 'react-bootstrap/Col';
import type { ReactNode } from 'react';
import Details from '../../forms/Details';
import { omitUndefined } from '../../../utils/omitUndefined';

interface RhfChoiceGroupLayoutProps<T> {
  name: string;
  legend: string;
  legendId: string;
  legendClassName?: string | undefined;
  role?: 'radiogroup' | undefined;
  describedBy?: string | undefined;
  helpId?: string | undefined;
  validationMessageId: string;
  errorMessage?: string | undefined;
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
    describedBy,
    helpId,
    validationMessageId,
    errorMessage,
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
      aria-describedby={describedBy}
      aria-invalid={errorMessage ? true : undefined}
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
          <Form.Text as='p' id={helpId} className='contextual-help'>
            {inlineHelp}
          </Form.Text>
        ) : null}
        {inlineHelp && inlineHelpTitle ? (
          <Details
            {...omitUndefined({ id: helpId })}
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
        {errorMessage ? (
          <Form.Control.Feedback
            type='invalid'
            id={validationMessageId}
            className='form-validation-message'
          >
            {errorMessage}
          </Form.Control.Feedback>
        ) : null}
      </Form.Group>
    </fieldset>
  );
};

export default RhfChoiceGroupLayout;
