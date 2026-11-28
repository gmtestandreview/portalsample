'use client';
import {
  ColorSwatchPicker as AriaColorSwatchPicker,
  ColorSwatchPickerItem as AriaColorSwatchPickerItem,
  type ColorSwatchPickerItemProps,
  type ColorSwatchPickerProps,
} from 'react-aria-components/ColorSwatchPicker';
import { ColorSwatch } from '../ColorSwatch/ColorSwatch';
import './ColorSwatchPicker.css';

export const ColorSwatchPicker = ({
  children,
  ...props
}: Readonly<ColorSwatchPickerProps>) => {
  return <AriaColorSwatchPicker {...props}>{children}</AriaColorSwatchPicker>;
};

export const ColorSwatchPickerItem = (
  props: Readonly<ColorSwatchPickerItemProps>,
) => {
  return (
    <AriaColorSwatchPickerItem {...props}>
      <ColorSwatch />
    </AriaColorSwatchPickerItem>
  );
};
