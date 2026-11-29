'use client';
import {
  ColorSwatch as AriaColorSwatch,
  type ColorSwatchProps,
} from 'react-aria-components/ColorSwatch';
import './ColorSwatch.css';

/** Displays a single color as a swatch. */
export const ColorSwatch = (props: Readonly<ColorSwatchProps>) => {
  return (
    <AriaColorSwatch
      {...props}
      style={({ color }) => ({
        background: `linear-gradient(${String(color)}, ${String(color)}),
          repeating-conic-gradient(#CCC 0% 25%, white 0% 50%) 50% / 16px 16px`,
      })}
    />
  );
};
