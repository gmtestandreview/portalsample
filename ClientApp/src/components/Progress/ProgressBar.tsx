import type React from 'react';

interface ProgressBarProps {
  percent: number;
  status: string;
}

/** Displays a progress bar with a percentage and status label. */
const ProgressBar: React.FC<ProgressBarProps> = ({ percent, status }) => (
  <div className='w-100 mt-2'>
    <h3 className='d-flex justify-content-between mb-1 h5'>
      <span>{status}</span>
      <span>{` ${percent}%`}</span>
    </h3>
    <progress
      aria-label={status}
      aria-valuetext={`${percent}%`}
      className='w-100'
      value={percent}
      max={100}
      style={{
        height: 24,
      }}
    />
  </div>
);

export default ProgressBar;
