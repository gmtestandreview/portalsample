import { useCallback, useState } from 'react';
import type React from 'react';
import { Form, InputGroup } from 'react-bootstrap';

import findElementInTreeById from '../../Utilities/findElementInTreeById';
import { omitUndefined } from '../../../utils/omitUndefined';
import { omitKeys } from '../../../utils/omitKeys';
import type {
  CustomInputControlRef,
  CustomInputForwardRefProps,
} from './types';

/**
 * Text input and calendar trigger used by `CustomDatePicker`; form-library neutral,
 * the owner passes `hasError` and `errorMessage`.
 * The input and button behave as one focusable field so validation and calendar
 * state remain consistent while focus moves between them.
 */
type CustomDateInputProps = CustomInputForwardRefProps & {
  ref?: React.Ref<CustomInputControlRef>;
};

/** Renders the custom date entry field used by the portal date picker. */
const CustomDateInput = (customInputProps: CustomDateInputProps) => {
  const {
    calendarButtonTitle,
    calendarOnKeyDown,
    className,
    containerClassName = '',
    disabled,
    errorMessage,
    forwardedFeedbackRef,
    forwardedInlineHelpRef,
    forwardedControlRef,
    ref,
    hasError,
    inlineHelp,
    label,
    name,
    onBlur,
    onChange,
    onKeyDown,
    handleEnsureCalendarClosed,
    handleOpenCalendar,
    placeholder,
    readOnly,
    wrapperUUID,
    ...remainingProps
  } = customInputProps;

  // `handleCloseCalendar` is part of the props contract but this control does not use it.
  // Omit it so it is not forwarded to the DOM input.
  const theRest = omitKeys(remainingProps, 'handleCloseCalendar');

  const helpId = inlineHelp ? `help-${name}` : undefined;
  const [focused, setFocused] = useState(false);
  const controlRef = useCallback(
    (element: CustomInputControlRef | null) => {
      if (forwardedControlRef) {
        forwardedControlRef.current = element;
      }
      if (typeof ref === 'function') {
        ref(element);
      } else if (ref) {
        ref.current = element;
      }
    },
    [forwardedControlRef, ref],
  );

  // This is required as the input field and calendar button have different onFocus/onBlur events
  // which triggered the field onBlur if either were blurred.  This approach ensures that the
  // field onBlur is only called if the new focus is not on the input field or calendar button
  const handleInputAndButtonFocusEvents = (
    event: React.FocusEvent<any>,
    targetLosingFocus: Element | null,
    targetReceivingFocus: Element | null,
    elementId: string,
  ) => {
    const targetLosingFocusInElement = findElementInTreeById(
      targetLosingFocus,
      elementId,
    );
    const targetReceivingFocusInElement = findElementInTreeById(
      targetReceivingFocus,
      elementId,
    );

    if (
      targetLosingFocusInElement &&
      targetReceivingFocus !== null &&
      !targetReceivingFocusInElement
    ) {
      handleEnsureCalendarClosed();
      onBlur?.call(this, event);
      setFocused(false);
    } else {
      setFocused(true);
    }
  };

  const handleCustomBlur = <E extends HTMLElement>(
    event: React.FocusEvent<E>,
  ) => {
    // OnBlur - target is what loses the focus and related target is what receives focus (if any)
    handleInputAndButtonFocusEvents(
      event,
      event.target,
      event.relatedTarget,
      wrapperUUID,
    );
  };

  const handleCustomFocus = <E extends HTMLElement>(
    event: React.FocusEvent<E>,
  ) => {
    // OnFocus - target is what receives the focus and related target is what loses focus (if any)
    handleInputAndButtonFocusEvents(
      event,
      event.relatedTarget,
      event.target,
      wrapperUUID,
    );
  };

  const handleCustomOnClick = () => {
    setFocused(true);
    handleOpenCalendar();
  };

  return (
    <Form.Group
      className={`form-field-container ${containerClassName}`}
      controlId={name}
    >
      {label && <Form.Label>{label}</Form.Label>}
      {inlineHelp ? (
        <Form.Text
          as='p'
          id={helpId}
          className='contextual-help'
          ref={forwardedInlineHelpRef}
        >
          {inlineHelp}
        </Form.Text>
      ) : null}

      <InputGroup className={`w-md-50 ${focused ? 'custom-focus' : ''}`}>
        <Form.Control
          {...theRest}
          {...omitUndefined({
            'aria-describedby': hasError ? `${name}-validation-msg` : helpId,
            disabled,
            placeholder,
            readOnly,
            onChange,
            onKeyDown,
          })}
          className={`form-field form-text-input ${className ?? ''}`}
          isInvalid={hasError === true}
          onBlur={handleCustomBlur}
          onFocus={handleCustomFocus}
          ref={controlRef}
          type='text'
        />

        <button
          aria-label={`Choose your ${calendarButtonTitle.toLowerCase()}`}
          aria-describedby={helpId}
          className='custom-input-button'
          disabled={disabled === true || readOnly}
          onBlur={handleCustomBlur}
          onClick={handleCustomOnClick}
          onFocus={handleCustomFocus}
          onKeyDown={calendarOnKeyDown}
          title={calendarButtonTitle}
          type='button'
        >
          <span className='icon-calendar' aria-hidden='true' />
        </button>
      </InputGroup>

      {hasError ? (
        <Form.Control.Feedback
          ref={forwardedFeedbackRef}
          type='invalid'
          id={`${name}-validation-msg`}
          className='form-validation-message'
        >
          {errorMessage}
        </Form.Control.Feedback>
      ) : null}
    </Form.Group>
  );
};

CustomDateInput.displayName = 'CustomDateInput';

export default CustomDateInput;
