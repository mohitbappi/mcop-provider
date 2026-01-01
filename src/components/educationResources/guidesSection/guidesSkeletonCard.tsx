import React from 'react';

export const GuidesSkeletonCard = () => {
  return (
    <div className='relative flex h-[222px] cursor-pointer py-4 pl-4 pr-4 bg-white border border-solid border-borderColor rounded-2xl animate-pulse'>
      <div className='absolute top-4 right-4'>
        <div className='w-6 h-6 bg-gray-200 rounded-full'></div>
      </div>
      <div className='flex items-center'>
        <div className='flex h-[174px] bg-gray-200 rounded-lg'></div>
      </div>
      <div className='flex flex-col ml-6 py-4 justify-between w-full'>
        <div className='flex flex-col'>
          <div className='flex items-center mb-4'>
            <div className='w-16 h-5 bg-gray-200 rounded mr-4'></div>
            <span className='w-1 h-5 bg-gray-200 rounded mx-2'></span>
            <div className='w-24 h-5 bg-gray-200 rounded'></div>
          </div>
          <div className='w-2/3 h-7 bg-gray-200 rounded mb-2'></div>
        </div>
        <div className='w-16 h-5 bg-gray-200 rounded'></div>
      </div>
    </div>
  );
};
