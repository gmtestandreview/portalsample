import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { describe, expect, it } from 'vitest';
import DigitalIdentityButton from '@/components/Buttons/DigitalIdentityButton';

describe(DigitalIdentityButton, () => {
  it('renders the router destination and accessible coat of arms', () => {
    expect.hasAssertions();

    render(
      <MemoryRouter>
        <DigitalIdentityButton to='/digital-identity'>
          Continue with Digital Identity
        </DigitalIdentityButton>
      </MemoryRouter>,
    );

    const link = screen.getByRole('link', {
      name: /continue with digital identity/i,
    });

    expect(link).toHaveAttribute('href', '/digital-identity');
    expect(link).toHaveClass('btn', 'btn-nmi-secondary', 'btn-digitalidentity');
    expect(
      screen.getByRole('img', { name: 'Australian Government Coat of Arms' }),
    ).toBeInTheDocument();
  });

  it('applies the supplied class to the link', () => {
    expect.hasAssertions();

    render(
      <MemoryRouter>
        <DigitalIdentityButton to='/digital-identity' className='fw-bold'>
          Continue with Digital Identity
        </DigitalIdentityButton>
      </MemoryRouter>,
    );

    expect(
      screen.getByRole('link', { name: /continue with digital identity/i }),
    ).toHaveClass('btn-digitalidentity', 'fw-bold');
  });
});
