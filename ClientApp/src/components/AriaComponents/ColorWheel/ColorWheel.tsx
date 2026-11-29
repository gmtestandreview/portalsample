'use client';
import {
  ColorWheel as AriaColorWheel,
  type ColorWheelProps as AriaColorWheelProps,
  ColorWheelTrack,
} from 'react-aria-components/ColorWheel';
import { ColorThumb } from '../ColorThumb/ColorThumb';
import './ColorWheel.css';
export type ColorWheelProps = Omit<
  AriaColorWheelProps,
  'outerRadius' | 'innerRadius'
>;

/** Provides a circular control for selecting a color hue. */
export const ColorWheel = (props: Readonly<ColorWheelProps>) => {
  return (
    <AriaColorWheel {...props} outerRadius={100} innerRadius={74}>
      <ColorWheelTrack />
      <ColorThumb />
    </AriaColorWheel>
  );
};
