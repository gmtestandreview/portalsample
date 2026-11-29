'use client';
import {
  ColorSlider as AriaColorSlider,
  type ColorSliderProps as AriaColorSliderProps,
  SliderOutput,
  SliderTrack,
} from 'react-aria-components/ColorSlider';
import { Label } from '../Form/Form';
import { ColorThumb } from '../ColorThumb/ColorThumb';
import './ColorSlider.css';

export interface ColorSliderProps extends AriaColorSliderProps {
  label?: string;
}

/** Provides a slider control for adjusting a color value. */
export const ColorSlider = ({
  label,
  ...props
}: Readonly<ColorSliderProps>) => {
  return (
    <AriaColorSlider {...props}>
      <Label>{label}</Label>
      <SliderOutput />
      <SliderTrack
        style={({ defaultStyle }) => ({
          background: [
            defaultStyle.background,
            'repeating-conic-gradient(#CCC 0% 25%, white 0% 50%) 50% / 16px 16px',
          ]
            .filter(Boolean)
            .join(', '),
        })}
      >
        <ColorThumb />
      </SliderTrack>
    </AriaColorSlider>
  );
};
