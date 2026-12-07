import type { ReactNode } from 'react';
import type { AutoSuggestContainerProps } from './types';
import RhfAutoSuggestContainer from './RhfAutoSuggestContainer';
import { omitUndefined } from '../../../utils/omitUndefined';

type RhfLookupFieldProps<T> = Omit<
  AutoSuggestContainerProps<T>,
  'id' | 'searchTerm' | 'inlineHelp' | 'placeholder'
> & {
  id?: string;
  searchTerm: string;
  inlineHelp?: ReactNode;
  placeholder?: string;
};

export const renderLookupHelp = (
  title: string | undefined,
  help: ReactNode,
): ReactNode =>
  title ? (
    <>
      <strong>{title}</strong>
      {help ? <> {help}</> : null}
    </>
  ) : (
    help
  );

export const renderRhfAutoSuggestField = <T,>({
  id,
  name,
  label,
  options,
  searchTerm,
  onSearchTermChange,
  onSelectedOption,
  onCancel,
  inlineHelp,
  placeholder,
}: Readonly<RhfLookupFieldProps<T>>) => (
  <fieldset className='d-block' aria-live='polite' role='group'>
    <legend className='visually-hidden'>
      {'Enter or find a '}
      {label}
    </legend>
    <RhfAutoSuggestContainer<T>
      name={name}
      label={label}
      options={options}
      searchTerm={searchTerm}
      onSearchTermChange={onSearchTermChange}
      onSelectedOption={onSelectedOption}
      onCancel={onCancel}
      touchOnChange={false}
      {...omitUndefined({ id, inlineHelp, placeholder })}
    />
  </fieldset>
);
