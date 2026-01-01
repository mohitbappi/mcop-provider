'use client';

import { ProfileImageContainer } from '@/components/profileImageContainer';
import { ActionButtonsGroup } from '../actionButtonsGroup';
import { GridModel } from '@/lib/models/gridView';

interface DataCardProps {
  data: any;
  grid: GridModel;
  onClick?: (data: any) => void;
}

export const DataCard = ({ data, grid, onClick }: DataCardProps) => {
  const title = grid?.title?.(data) ?? '';
  const subTitle = grid.subTitle?.(data) ?? '';
  const imageUrl = grid?.imageUrl?.(data);
  const firstCol = grid.firstCol?.(data) ?? [];
  const secondCol = grid.secondCol?.(data) ?? [];
  const actionButtons = grid?.actionButtons?.(data) ?? [];
  const profileContainerDecoration = imageUrl?.decoration ?? '';

  return (
    <div
      onClick={() => onClick?.(data)}
      className='relative cursor-pointer p-[1rem] bg-white border border-solid border-borderColor rounded-2xl'
    >
      <div className='absolute top-4 right-4'>
        <ActionButtonsGroup
          elements={actionButtons}
          className='space-x-4'
        />
      </div>
      <div className='flex xs:flex-col xs:flex-wrap w-full space-x-6 xs:space-x-6 sm:space-x-6 xs:gap-2'>
        <div className={`flex flex-col justify-center items-center xs:w-full`}>
          <ProfileImageContainer
            height={150}
            rounded='rounded-lg'
            width={150}
            imageUrl={imageUrl?.imageUrl ?? ''}
            name={title}
            profileDecoration={`${profileContainerDecoration} xs:w-full sm:w-full`}
          />
        </div>
        <div className='flex flex-col space-y-3 w-full'>
          <div className='flex flex-col space-y-1'>
            <span className='font-exo2 text-lg font-bold text-textPrimary-100'>
              {title}
            </span>
            <span className='font-exo2 text-xs font-normal text-textSecondary-100'>
              {subTitle}
            </span>
          </div>
          <div className='flex w-full 2xl:space-x-10 space-x-4'>
            <div className='flex flex-col space-y-3'>
              {firstCol.map((row, index) => {
                return (
                  <div
                    className='flex flex-col space-y-0'
                    key={index}
                  >
                    <span className='font-exo2 text-base font-normal text-textSecondary-100'>
                      {row.label}
                    </span>
                    {row.field}
                  </div>
                );
              })}
            </div>
            <div className='flex flex-col space-y-3'>
              {secondCol.map((row, index) => {
                return (
                  <div
                    className='flex flex-col space-y-0'
                    key={index}
                  >
                    <span className='font-exo2 text-base font-normal text-textSecondary-100'>
                      {row.label}
                    </span>
                    {row.field}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
