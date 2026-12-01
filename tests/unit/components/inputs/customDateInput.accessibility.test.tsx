import { describe, it, expect, vi } from 'vitest';
import { createRef } from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import CustomDateInput from '@/components/Inputs/RhfDatePicker/CustomDateInput';
import * as omitKeysModule from '@/utils/omitKeys';

const renderInput = (
  props: Partial<React.ComponentProps<typeof CustomDateInput>> = {},
) =>
  render(
    <>
      <div id='date-wrapper'>
        <CustomDateInput
          calendarButtonTitle='Calibration date'
          calendarOnKeyDown={vi.fn<() => void>()}
          handleCloseCalendar={vi.fn<() => void>()}
          handleEnsureCalendarClosed={vi.fn<() => void>()}
          handleOpenCalendar={vi.fn<() => void>()}
          label='Calibration date'
          name='calibrationDate'
          wrapperUUID='date-wrapper'
          {...props}
        />
      </div>
    </>,
  );

const expectCalendarFocusState = (input: HTMLElement) => {
  expect(input.closest('.input-group')).toHaveClass('custom-focus');
};

const expectCalendarBlurBeforeOpen = (
  handleEnsureCalendarClosed: ReturnType<typeof vi.fn>,
  onBlur: ReturnType<typeof vi.fn>,
) => {
  expect(handleEnsureCalendarClosed).not.toHaveBeenCalled();
  expect(onBlur).not.toHaveBeenCalled();
};

const expectCalendarOpened = (handleOpenCalendar: ReturnType<typeof vi.fn>) => {
  expect(handleOpenCalendar).toHaveBeenCalledTimes(1);
};

const expectCalendarClosedState = (
  handleEnsureCalendarClosed: ReturnType<typeof vi.fn>,
  onBlur: ReturnType<typeof vi.fn>,
  input: HTMLElement,
) => {
  expect(handleEnsureCalendarClosed).toHaveBeenCalledTimes(1);
  expect(onBlur).toHaveBeenCalledTimes(1);
  expect(input.closest('.input-group')).not.toHaveClass('custom-focus');
};

const expectCalendarChangeCallbacks = (
  onChange: ReturnType<typeof vi.fn>,
  onKeyDown: ReturnType<typeof vi.fn>,
) => {
  expect(onChange).toHaveBeenCalledWith(
    expect.objectContaining({ type: 'change' }),
  );
  expect(onKeyDown).toHaveBeenCalledWith(
    expect.objectContaining({ type: 'keydown', key: 'Enter' }),
  );
};

describe('customDateInput accessibility', () => {
  it('keeps the calendar picker button in the keyboard tab order', () => {
    expect.hasAssertions();

    renderInput();

    const calendarButton = screen.getByRole('button', {
      name: 'Choose your calibration date',
    });

    expect(calendarButton).not.toHaveAttribute('tabindex', '-1');
  });

  it('renders the calendar icon as decorative hidden markup without a presentation role', () => {
    expect.hasAssertions();

    renderInput();

    const calendarButton = screen.getByRole('button', {
      name: 'Choose your calibration date',
    });
    const icon = calendarButton.querySelector('.icon-calendar');

    expect(icon).toHaveAttribute('aria-hidden', 'true');
    expect(calendarButton.querySelector('[role="presentation"]')).toBeNull();
  });

  it('coordinates focus, blur, calendar opening, help, and validation feedback', async () => {
    expect.hasAssertions();

    const user = userEvent.setup();
    const handleEnsureCalendarClosed = vi.fn<() => void>();
    const handleOpenCalendar = vi.fn<() => void>();
    const onBlur = vi.fn<() => void>();
    const onChange = vi.fn<() => void>();
    const onKeyDown = vi.fn<() => void>();

    renderInput({
      className: 'extra-input',
      containerClassName: 'extra-container',
      errorMessage: 'Choose a valid date',
      handleEnsureCalendarClosed,
      handleOpenCalendar,
      hasError: true,
      inlineHelp: 'Use day, month, year',
      onBlur,
      onChange,
      onKeyDown,
      placeholder: 'DD/MM/YYYY',
    });

    const input = screen.getByRole('textbox', { name: 'Calibration date' });
    const calendarButton = screen.getByRole('button', {
      name: 'Choose your calibration date',
    });
    const outside = document.createElement('button');
    document.body.appendChild(outside);

    expect(input).toHaveAccessibleDescription('Choose a valid date');
    expect(input).toHaveAttribute('placeholder', 'DD/MM/YYYY');
    expect(input).toHaveClass('extra-input');
    expect(screen.getByText('Use day, month, year')).toHaveAttribute(
      'id',
      'help-calibrationDate',
    );
    expect(screen.getByText('Choose a valid date')).toHaveAttribute(
      'id',
      'calibrationDate-validation-msg',
    );

    fireEvent.focus(input, { relatedTarget: null });

    expectCalendarFocusState(input);

    fireEvent.blur(input, { relatedTarget: calendarButton });

    expectCalendarBlurBeforeOpen(handleEnsureCalendarClosed, onBlur);

    await user.click(calendarButton);

    expectCalendarOpened(handleOpenCalendar);

    fireEvent.blur(calendarButton, { relatedTarget: outside });

    expectCalendarClosedState(handleEnsureCalendarClosed, onBlur, input);

    fireEvent.change(input, { target: { value: '18/05/2026' } });
    fireEvent.keyDown(input, { key: 'Enter' });

    expectCalendarChangeCallbacks(onChange, onKeyDown);
  });

  it.each([{ disabled: true }, { readOnly: true }])(
    'disables the calendar button when the input is %o',
    (props) => {
      expect.hasAssertions();

      renderInput(props);

      expect(
        screen.getByRole('button', { name: 'Choose your calibration date' }),
      ).toBeDisabled();
    },
  );

  it('marks the text control invalid when the owner reports an error', () => {
    expect.hasAssertions();

    renderInput({ errorMessage: 'Required', hasError: true });

    expect(
      screen.getByRole('textbox', { name: 'Calibration date' }),
    ).toHaveClass('is-invalid');
  });

  it('does not forward the calendar close handler to the native input', () => {
    expect.hasAssertions();

    const handleCloseCalendar = vi.fn<() => void>();
    const omitKeysSpy = vi.spyOn(omitKeysModule, 'omitKeys');

    renderInput({ handleCloseCalendar });

    expect(omitKeysSpy).toHaveBeenCalledWith(
      expect.objectContaining({ handleCloseCalendar }),
      'handleCloseCalendar',
    );
    expect(
      screen.getByRole('textbox', { name: 'Calibration date' }),
    ).not.toHaveAttribute('handleclosecalendar');

    omitKeysSpy.mockRestore();
  });

  it('assigns the rendered native input to an object ref', () => {
    expect.hasAssertions();

    const ref = createRef<HTMLInputElement>();

    renderInput({ ref });

    expect(ref.current).toBe(
      screen.getByRole('textbox', { name: 'Calibration date' }),
    );
  });

  it('assigns the rendered native input to a callback ref and the forwarded control ref', () => {
    expect.hasAssertions();

    const ref = vi.fn<(element: HTMLInputElement | null) => void>();
    const forwardedControlRef = createRef<HTMLInputElement>();

    renderInput({ forwardedControlRef, ref });

    const input = screen.getByRole('textbox', { name: 'Calibration date' });

    expect(ref).toHaveBeenCalledWith(input);
    expect(forwardedControlRef.current).toBe(input);
  });
});
