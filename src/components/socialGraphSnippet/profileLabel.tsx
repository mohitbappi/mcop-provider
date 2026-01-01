'use client';

import { ProfileLabelProps } from '@/lib/models/socialGraphSnippet';
import { FC } from 'react';
import { appendEllipses } from '@/utils/helpers';

export const ProfileLabel: FC<ProfileLabelProps> = ({ snippetItem }) => {
  return (
    <div className='flex flex-col items-center justify-start min-h-[48px] w-[96px]'>
      <div className='flex w-full justify-center items-start'>
        <span
          className={`font-exo2 text-sm text-center break-words w-full ${
            snippetItem?.isActive ? 'font-bold' : 'font-normal'
          } text-textPrimary-100`}
        >
          {appendEllipses(snippetItem?.title ?? '', 23)}
        </span>
      </div>

      {snippetItem?.subTitle && (
        <div className='flex w-full justify-center items-start'>
          <span className='font-exo2 text-sm font-normal text-textPrimary-100 text-center break-words w-full'>
            {appendEllipses(snippetItem?.subTitle ?? '', 23)}
          </span>
        </div>
      )}

      {snippetItem?.count && (
        <div>
          <span className='font-exo2 text-sm font-bold text-textPrimary-100 text-center'>
            +{snippetItem?.count}
          </span>
        </div>
      )}
    </div>
  );
};
