import React from 'react';

export const ArticleSkeletonCard = () => {
  return (
    <div className='flex relative h-[222px] cursor-pointer py-4 pl-6 pr-4 bg-white border border-solid border-borderColor rounded-2xl animate-pulse'>
      <div className='absolute top-4 right-4'>
        <div className='w-6 h-6 bg-gray-200 rounded-full'></div>
      </div>
      <div className='flex flex-col justify-between w-full'>
        <div className='flex flex-col'>
          <div className='flex items-center mb-4'>
            <div className='w-16 h-5 bg-gray-200 rounded'></div>
            <span className='mx-2'>|</span>
            <div className='w-24 h-5 bg-gray-200 rounded'></div>
          </div>
          <div className='w-2/3 h-7 bg-gray-200 rounded mb-2'></div>
          <div className='w-full h-14 bg-gray-200 rounded mb-4'></div>
        </div>
        <div className='w-20 h-5 bg-gray-200 rounded'></div>
      </div>
    </div>
  );
};
