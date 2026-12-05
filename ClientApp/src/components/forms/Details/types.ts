import type { ReactNode } from 'react';

export interface DetailsProps {
  id?: string;
  title: string | ReactNode;
  inlineHelp?: string | ReactNode;
}
