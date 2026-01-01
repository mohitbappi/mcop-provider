'use client';

import React from 'react';

export const ProfileCardSkeleton: React.FC = () => {
  return (
    <div className='flex flex-col items-center justify-between min-h-[136px] z-10 rounded-2xl p-2 animate-pulse'>
      <div className='flex relative rounded-full justify-center items-center bg-gray-300 h-[54px] w-[54px]' />
      <div className='flex flex-col items-center justify-start min-h-[48px] w-[96px]'>
        <div className='bg-gray-300 h-4 w-3/4 rounded' />
        <div className='bg-gray-300 h-4 w-1/4 rounded mt-2' />
      </div>
    </div>
  );
};
