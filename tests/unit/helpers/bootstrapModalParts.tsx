import type { ReactNode } from 'react';

interface ModalRegionProps {
  children: ReactNode;
}

const renderModalRegion = ({ children }: ModalRegionProps) => (
  <div>{children}</div>
);

const renderModalTitle = ({ children }: ModalRegionProps) => (
  <h3>{children}</h3>
);

export const bootstrapModalParts = {
  Header: renderModalRegion,
  Title: renderModalTitle,
  Body: renderModalRegion,
  Footer: renderModalRegion,
};
