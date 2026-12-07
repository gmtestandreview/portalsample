import type React from 'react';

export interface ProgressBarProps {
  /** Progress amount; values are clamped to the inclusive range from 0 to 100. */
  percent: number;
  /** Accessible status label displayed beside the percentage. */
  status: string;
}

/** Displays a progress bar with a percentage and status label. */
const ProgressBar: React.FC<ProgressBarProps> = ({ percent, status }) => {
  const value = Number.isFinite(percent)
    ? Math.min(100, Math.max(0, percent))
    : 0;
  const label = status.trim() || 'Upload progress';

  return (
    <div className='w-100 mt-2'>
      <h3 className='d-flex justify-content-between mb-1 h5'>
        <span>{label}</span>
        <span>{`${value}%`}</span>
      </h3>
      <progress
        aria-label={label}
        aria-valuetext={`${value}%`}
        className='w-100'
        value={value}
        max={100}
        style={{
          height: 24,
        }}
      />
    </div>
  );
};

export default ProgressBar;
