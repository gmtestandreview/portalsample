import type { ReactNode } from 'react';

export interface AddressLookupProps {
  /** React Hook Form path where the selected address details are stored. */
  name: string;
  /** Address field label. Defaults to `Address`. */
  label?: string;
  /** Maximum number of address matches to show; omitted or zero leaves the list uncapped. */
  maxResults?: number;
  /** Placeholder text for the address search input. */
  placeholder?: string;
  /** Shows the formatted address as summary text instead of the lookup controls. */
  isSummary?: boolean | undefined;
  /** Disables the manual-entry controls when manual address entry is active. */
  disabled?: boolean;
  /** Help content shown with the manual address input. */
  inlineHelp?: ReactNode;
}

export interface ManualAddressInputProps {
  name: string;
  disabled?: boolean;
  inlineHelp?: ReactNode;
}
