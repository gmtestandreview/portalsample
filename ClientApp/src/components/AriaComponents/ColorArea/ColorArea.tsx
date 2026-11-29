'use client';
import {
  ColorArea as AriaColorArea,
  type ColorAreaProps,
} from 'react-aria-components/ColorArea';
import { ColorThumb } from '../ColorThumb/ColorThumb';
import './ColorArea.css';

/** Provides a two-dimensional area for selecting a color value. */
export const ColorArea = (props: Readonly<ColorAreaProps>) => {
  return (
    <AriaColorArea {...props}>
      <ColorThumb />
    </AriaColorArea>
  );
};
