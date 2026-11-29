'use client';
import {
  Slider as AriaSlider,
  SliderOutput,
  type SliderProps as AriaSliderProps,
  SliderThumb,
  SliderTrack,
  SliderFill,
} from 'react-aria-components/Slider';
import { Label } from '../Form/Form';
import { omitUndefined } from '../../../utils/omitUndefined';
import './Slider.css';

export interface SliderProps<T> extends AriaSliderProps<T> {
  /** Label for the slider. */
  label?: string;
  /** Aria labels for each thumb. */
  thumbLabels?: string[];
  /**
   * The offset from which to start the fill.
   *
   * @default 0
   */
  fillOffset?: number;
}

/** Lets users adjust a numeric value or range with a slider. */
export const Slider = <T extends number | number[]>({
  label,
  thumbLabels,
  fillOffset,
  ...props
}: Readonly<SliderProps<T>>) => {
  return (
    <AriaSlider {...props}>
      {label && <Label>{label}</Label>}
      <SliderOutput />
      <SliderTrack>
        {({ state, isDisabled }) => (
          <>
            <div
              className='track inset'
              data-disabled={isDisabled || undefined}
            >
              <SliderFill {...omitUndefined({ offset: fillOffset })} />
            </div>
            {state.values
              .map((_, index) => ({
                id: thumbLabels?.at(index) ?? `thumb-${index}`,
                index,
              }))
              .map((thumb) => (
                <SliderThumb
                  key={thumb.id}
                  index={thumb.index}
                  {...omitUndefined({
                    'aria-label': thumbLabels?.at(thumb.index),
                  })}
                  className='react-aria-SliderThumb indicator'
                />
              ))}
          </>
        )}
      </SliderTrack>
    </AriaSlider>
  );
};
