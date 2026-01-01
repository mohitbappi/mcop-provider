import React from 'react';

export const FaqsSectionSkeleton = () => {
  return (
    <div className='flex flex-col justify-center px-[19px] py-[22px] mb-6 rounded-[4px] border-solid border-t-0 border-l-0 border-r-0 border-b-[1px] border-secondary-100 shadow-accordionInner bg-white'>
      <div className='relative flex items-center justify-between'>
        <div className='flex items-center'>
          <div className='w-6 h-6 bg-gray-300 rounded-full mr-6'></div>
          <div className='w-32 h-4 bg-gray-300 rounded mr-6'></div>
        </div>
        <div className='flex items-center'>
          <div className='w-10 h-10 bg-gray-300 rounded-full'></div>
        </div>
      </div>
    </div>
  );
};
