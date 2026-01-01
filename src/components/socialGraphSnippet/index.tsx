'use client';

import React from 'react';

import { SocialGraphSnippetProps } from '@/lib/models/socialGraphSnippet';
import { ProfileCard } from '@/components/socialGraphSnippet/profileCard';
import { ProfileCardSkeleton } from '@/components/socialGraphSnippet/profileCardSkeleton';

export const SocialGraphSnippet: React.FC<SocialGraphSnippetProps> = ({
  title,
  snippetData,
  handleScrollEnd,
  isPaginationLoading,
  isLoading,
}) => {
  const stepperLinePadding = snippetData?.length > 2 ? 'px-8' : 'px-[76px]';
  const stepperLines = snippetData?.length > 2 ? 12 : 8;

  return (
    <div className='relative flex-col xs:w-[419px] sm:w-[31rem] mx:w-[24.5rem] w-[412px] h-[196px] rounded-3xl overflow-hidden'>
      <div className='absolute inset-0 bg-gradient-to-b from-white to-blue-100 h-full w-full opacity-5 z-0' />
      <div className='z-10 items-center px-9 flex bg-blue-100/10 h-[52px] w-full'>
        <span className='z-10 font-exo2 text-sm font-semibold text-textPrimary-100'>
          {title}
        </span>
      </div>
      <div
        className={`z-10 flex px-3 xs:px-0 py-2 
          ${snippetData?.length > 2 ? 'justify-between' : 'justify-evenly'} 
          h-[144px] items-center relative`}
      >
        {!isLoading && (
          <div className={`absolute inset-11 ${stepperLinePadding} flex`}>
            {Array.from({ length: stepperLines }).map((_, index) => (
              <div
                key={index}
                className='flex-1 h-[3px] bg-blue-100/20 rounded-lg mx-1'
              />
            ))}
          </div>
        )}
        {isLoading
          ? Array.from({ length: 3 }).map((_, index) => (
              <ProfileCardSkeleton key={index} />
            ))
          : snippetData?.map((snippetItem, index) => (
              <ProfileCard
                snippetItem={snippetItem}
                handleScrollEnd={handleScrollEnd}
                isPaginationLoading={isPaginationLoading}
                key={index}
              />
            ))}
      </div>
    </div>
  );
};
