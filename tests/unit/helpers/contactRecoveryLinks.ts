import { screen } from '@testing-library/react';
import { expect } from 'vitest';

export const expectContactRecoveryLinks = () => {
  expect(screen.getByRole('link', { name: 'Go to dashboard' })).toHaveAttribute(
    'href',
    '/',
  );
  expect(
    screen.getByRole('link', { name: 'infotm@measurement.gov.au' }),
  ).toHaveAttribute(
    'href',
    'mailto:infotm@measurement.gov.au?Subject=Error on NMI Services portal',
  );
};
