import { PatternFormat } from 'react-number-format';

/** Displays an ABN consistently in organisation headings and summaries. */
const FormattedAbn = ({
  value,
}: Readonly<{
  /** ABN value displayed using the standard grouped digit format. */
  value: string | undefined;
}>) => (
  <span id='orgABN' className='d-inline-block me-3 fs-5 fw-normal'>
    {'ABN: '}
    <PatternFormat
      value={value ?? null}
      displayType='text'
      format='## ### ### ###'
      aria-hidden='true'
      role='presentation'
      valueIsNumericString={false}
    />
  </span>
);

export default FormattedAbn;
