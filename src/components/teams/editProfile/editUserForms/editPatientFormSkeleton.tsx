import React from 'react';
import { Skeleton } from '@mui/material';
import { SocialGraphSnippet } from '@/components/socialGraphSnippet';

export const EditPatientFormSkeleton = () => {
  return (
    <div className='mx:flex xs:w-full h-full overflow-auto'>
      <div className='flex flex-col w-full bg-white p-10'>
        <div className='flex w-full justify-between'>
          <Skeleton
            variant='text'
            width={200}
            height={40}
          />
          <Skeleton
            variant='text'
            width={150}
            height={30}
          />
        </div>
        <div className='flex w-full mt-6 space-x-[68px]'>
          <Skeleton
            className='rounded-2xl w-[196px] h-[196px]'
            variant='rounded'
            width={196}
            height={196}
          />
          <div className='flex flex-col space-y-2'>
            <SocialGraphSnippet
              snippetData={[]}
              isLoading
            />
          </div>
        </div>
        <div className='flex w-full mt-[80px] space-x-10'>
          <div className='flex flex-col space-y-[60px]'>
            <Skeleton
              variant='rounded'
              className='rounded-lg'
              width={318}
              height={40}
            />
            <Skeleton
              variant='rounded'
              className='rounded-lg'
              width={318}
              height={40}
            />
          </div>
          <div className='flex flex-col space-y-[60px]'>
            <Skeleton
              variant='rounded'
              className='rounded-lg'
              width={318}
              height={40}
            />
            <Skeleton
              variant='rounded'
              className='rounded-lg'
              width={318}
              height={40}
            />
          </div>
        </div>
      </div>
      <div className='w-px bg-gray-200' />
      <div className='flex flex-col w-full bg-white p-10'>
        <Skeleton
          variant='text'
          width={250}
          height={40}
          className='mb-[48px]'
        />
        <div className='flex w-full space-x-10'>
          <div className='flex flex-col space-y-10'>
            <Skeleton
              variant='rounded'
              className='rounded-lg'
              width={318}
              height={40}
            />
            <Skeleton
              variant='rounded'
              className='rounded-lg'
              width={318}
              height={40}
            />
            <Skeleton
              variant='rounded'
              className='rounded-lg'
              width={318}
              height={40}
            />
            <Skeleton
              variant='rounded'
              className='rounded-lg'
              width={318}
              height={40}
            />
            <Skeleton
              variant='rounded'
              className='rounded-lg'
              width={318}
              height={40}
            />
          </div>
          <div className='flex flex-col space-y-10'>
            <Skeleton
              variant='rounded'
              className='rounded-lg'
              width={318}
              height={40}
            />
            <Skeleton
              variant='rounded'
              className='rounded-lg'
              width={318}
              height={40}
            />
            <Skeleton
              variant='rounded'
              className='rounded-lg'
              width={318}
              height={40}
            />
            <Skeleton
              variant='rounded'
              className='rounded-lg'
              width={318}
              height={40}
            />
          </div>
        </div>
        <Skeleton
          variant='rounded'
          width={160}
          height={40}
          className='rounded-lg mt-[48px]'
        />
      </div>
    </div>
  );
};
