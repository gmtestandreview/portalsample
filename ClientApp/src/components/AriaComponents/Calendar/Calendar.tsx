'use client';
import {
  Calendar as AriaCalendar,
  CalendarCell as AriaCalendarCell,
  CalendarGrid as AriaCalendarGrid,
  CalendarHeading,
  type CalendarProps as AriaCalendarProps,
  type DateValue,
  type CalendarCellProps,
  type CalendarGridProps,
} from 'react-aria-components/Calendar';
import { Text } from '../Content/Content';
import { ChevronLeft, ChevronRight } from '../NmiIcon';
import { Button } from '../Button/Button';
import './Calendar.css';

export interface CalendarProps<
  T extends DateValue,
> extends AriaCalendarProps<T> {
  errorMessage?: string;
}

/** Provides an accessible calendar surface for choosing dates. */
export const Calendar = <T extends DateValue>({
  errorMessage,
  ...props
}: Readonly<CalendarProps<T>>) => {
  const months = props.visibleDuration?.months ?? 1;
  return (
    <AriaCalendar {...props}>
      <div className='months'>
        {Array.from({ length: months }, (_, i) => (
          <div key={i} className='month'>
            <div className='calendar-header'>
              {i === 0 && (
                <Button slot='previous' variant='quiet'>
                  <ChevronLeft />
                </Button>
              )}
              <CalendarHeading offset={{ months: i }} />
              {i === months - 1 && (
                <Button slot='next' variant='quiet'>
                  <ChevronRight />
                </Button>
              )}
            </div>
            <CalendarGrid offset={{ months: i }}>
              {(date) => <CalendarCell date={date} />}
            </CalendarGrid>
          </div>
        ))}
      </div>
      {errorMessage && <Text slot='errorMessage'>{errorMessage}</Text>}
    </AriaCalendar>
  );
};

export const CalendarCell = (props: Readonly<CalendarCellProps>) => {
  return (
    <AriaCalendarCell
      {...props}
      className='react-aria-CalendarCell button-base'
      data-variant='quiet'
    />
  );
};

export const CalendarGrid = (props: Readonly<CalendarGridProps>) => {
  return <AriaCalendarGrid {...props} />;
};
