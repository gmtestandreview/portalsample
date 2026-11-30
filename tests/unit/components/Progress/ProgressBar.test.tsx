import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import ProgressBar from '@/components/Progress/ProgressBar';

describe('progress bar', () => {
  it('renders the status and percent as an accessible progress bar', () => {
    expect.hasAssertions();

    render(<ProgressBar percent={42} status='Uploading' />);

    const progressBar = screen.getByRole('progressbar', { name: 'Uploading' });

    expect({
      value: (progressBar as HTMLProgressElement).value,
      max: (progressBar as HTMLProgressElement).max,
      valueText: progressBar.getAttribute('aria-valuetext'),
      status: screen.getByText('Uploading').textContent,
      percent: screen.getByText('42%').textContent,
    }).toMatchObject({
      value: 42,
      max: 100,
      valueText: '42%',
      status: 'Uploading',
      percent: '42%',
    });
  });
});
