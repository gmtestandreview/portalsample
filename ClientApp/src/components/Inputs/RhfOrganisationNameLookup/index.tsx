import { useMemo } from 'react';
import type { ReactNode } from 'react';
import { useFormContext, useWatch } from 'react-hook-form';
import type { OrgNameOption } from '../../../api/web-api-client';
import { getFilteredSuggestions } from './suggestionUtils';
import type { AutoSuggestOption } from '../RhfAutoSuggest/types';
import {
  renderLookupHelp,
  renderRhfAutoSuggestField,
} from '../RhfAutoSuggest/renderRhfAutoSuggestField';
import { useDebouncedLookupState } from '../RhfAutoSuggest/useDebouncedLookupState';
import { omitUndefined } from '../../../utils/omitUndefined';

export interface OrganisationNameLookupProps {
  /** DOM id for the input. */
  id?: string;
  /** React Hook Form path for the typed or selected organisation name. */
  name: string;
  /** Input label. Defaults to `Organisation name`. */
  label?: string;
  /** Placeholder text for the organisation search input. */
  placeholder?: string;
  /** Heading for the optional inline help content. */
  inlineHelpTitle?: string;
  /** Optional content displayed in the lookup's inline help disclosure. */
  inlineHelp?: string | ReactNode;
  /** Property name on each `orgNameOptions` record that is matched and shown as the suggestion. */
  optionsFieldName?: string;
  /** Optional form path whose value constrains suggestions by a matching record property. */
  parentName?: string;
  /** Record property name compared with the value at `parentName`. */
  parentOptionsName?: string;
  /** Case-insensitive matching mode for the organisation name and configured parent value. Defaults to `includes`. */
  matchType?: 'startsWith' | 'includes' | 'endsWith';
  /** Maximum number of matching suggestions; defaults to 30. */
  maxResults?: number;
}

/** Connects organisation name suggestions to a React Hook Form field. */
const RhfOrganisationNameLookup = (
  props: Readonly<OrganisationNameLookupProps>,
) => {
  const {
    id,
    name,
    label,
    placeholder,
    inlineHelpTitle,
    inlineHelp,
    optionsFieldName,
    parentName,
    parentOptionsName,
    matchType = 'includes',
    maxResults = 30,
  } = props;

  const { setValue } = useFormContext();
  const value = useWatch({ name }) as string | undefined;
  const options = useWatch({ name: 'orgNameOptions' }) as
    | OrgNameOption[]
    | undefined;
  const parentValue = useWatch({
    name: parentName ?? name,
  }) as string | undefined;

  const {
    searchTerm,
    setSearchTerm,
    debouncedTerm,
    dismissedTerm,
    setDismissedTerm,
  } = useDebouncedLookupState(value);

  const suggestions = useMemo<AutoSuggestOption<string>[]>(() => {
    if (
      !searchTerm.trim() ||
      !debouncedTerm.trim() ||
      optionsFieldName === undefined ||
      dismissedTerm === searchTerm
    ) {
      return [];
    }

    return getFilteredSuggestions({
      inputValue: debouncedTerm,
      matchType,
      maxResults,
      options: (options ?? []) as unknown as Record<string, unknown>[],
      optionsFieldName,
      ...(parentName === undefined ? {} : { parentOptionsName, parentValue }),
    }).map((displayText) => ({
      id: displayText,
      displayText,
      value: displayText,
    }));
  }, [
    searchTerm,
    debouncedTerm,
    dismissedTerm,
    options,
    parentValue,
    optionsFieldName,
    parentName,
    parentOptionsName,
    matchType,
    maxResults,
  ]);

  const onSearchTermChange = (term: string) => {
    setSearchTerm(term);
    setValue(name, term, {
      shouldDirty: true,
      shouldValidate: true,
    });
  };

  const onSelectedOption = (option: AutoSuggestOption<string>) => {
    const selectedValue = option.value;
    setSearchTerm(selectedValue);
    setValue(name, selectedValue, {
      shouldDirty: true,
      shouldTouch: true,
      shouldValidate: true,
    });
  };

  const onCancel = () => {
    setDismissedTerm(searchTerm);
  };

  const help = renderLookupHelp(inlineHelpTitle, inlineHelp);

  return renderRhfAutoSuggestField<string>({
    ...omitUndefined({ id, placeholder, inlineHelp: help }),
    name,
    label: label ?? 'Organisation name',
    options: suggestions,
    searchTerm,
    onSearchTermChange,
    onSelectedOption,
    onCancel,
  });
};

export default RhfOrganisationNameLookup;
