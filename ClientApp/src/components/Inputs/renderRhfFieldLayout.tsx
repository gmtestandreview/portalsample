import type { ReactNode } from 'react';
import Form from 'react-bootstrap/Form';
import Details from '../forms/Details';
import { omitUndefined } from '../../utils/omitUndefined';

interface RhfFieldLayoutProps {
  controlId: string;
  containerClassName: string;
  label?: ReactNode;
  showEmptyLabel?: boolean;
  inlineHelp?: ReactNode;
  inlineHelpTitle?: string;
  helpId?: string;
  validationMessageId: string;
  errorMessage?: string;
  errorMessageSuffix?: ReactNode;
  children: ReactNode;
}

export const renderRhfFieldLayout = ({
  controlId,
  containerClassName,
  label,
  showEmptyLabel = false,
  inlineHelp,
  inlineHelpTitle,
  helpId,
  validationMessageId,
  errorMessage,
  errorMessageSuffix,
  children,
}: Readonly<RhfFieldLayoutProps>) => {
  const renderHelp = () => {
    if (!inlineHelp) {
      return null;
    }
    if (inlineHelpTitle) {
      return (
        <Details
          {...omitUndefined({ id: helpId })}
          title={inlineHelpTitle}
          inlineHelp={inlineHelp}
        />
      );
    }
    return (
      <Form.Text as='p' id={helpId} className='contextual-help'>
        {inlineHelp}
      </Form.Text>
    );
  };

  return (
    <Form.Group
      className={`form-field-container ${containerClassName}`}
      controlId={controlId}
    >
      {showEmptyLabel || label ? <Form.Label>{label}</Form.Label> : null}
      {renderHelp()}
      {children}
      {errorMessage ? (
        <Form.Control.Feedback
          type='invalid'
          id={validationMessageId}
          className='form-validation-message'
        >
          {errorMessage}
          {errorMessageSuffix}
        </Form.Control.Feedback>
      ) : null}
    </Form.Group>
  );
};
