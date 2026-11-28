import {
  ColorThumb as AriaColorThumb,
  type ColorThumbProps,
} from 'react-aria-components/ColorThumb';
import './ColorThumb.css';

export const ColorThumb = (props: Readonly<ColorThumbProps>) => {
  return <AriaColorThumb {...props} />;
};
