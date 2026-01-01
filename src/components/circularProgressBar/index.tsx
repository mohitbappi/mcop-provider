import React from 'react';
import CircularProgress from '@mui/material/CircularProgress';
import { CircularProgressBarProps } from '@/lib/models/circularProgressBar';

export const CircularProgressBar = (props: CircularProgressBarProps) => {
  const { value, size = 46 } = props || {};

  return (
    <div className='relative inline-flex'>
      <CircularProgress
        variant='determinate'
        value={100}
        className='text-secondary-100'
        size={size}
        thickness={3}
      />
      <CircularProgress
        variant='determinate'
        value={value}
        className='absolute left-0 text-blue-100'
        size={size}
        thickness={3}
      />
    </div>
  );
};
