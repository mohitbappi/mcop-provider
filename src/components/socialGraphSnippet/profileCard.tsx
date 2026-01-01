'use client';

import { useRef, useState, FC } from 'react';
import { ProfileCardProps } from '@/lib/models/socialGraphSnippet';
import { ProfileLabel } from '@/components/socialGraphSnippet/profileLabel';
import { ProfileContainer } from './profileContainer';
import { CircularProgress, ClickAwayListener, Tooltip } from '@mui/material';
import { ProfileImageContainer } from '../profileImageContainer';

export const ProfileCard: FC<ProfileCardProps> = ({
  snippetItem,
  handleScrollEnd,
  isPaginationLoading,
}) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [scrollEndReached, setScrollEndReached] = useState(false);
  const [open, setOpen] = useState(false);

  const handleTooltipClose = () => {
    setOpen(false);
  };

  const handleTooltipOpen = () => {
    if (snippetItem?.popperData) {
      setOpen(true);
    }
  };

  const onScroll = () => {
    if (scrollRef.current) {
      const { scrollTop, scrollHeight, clientHeight } = scrollRef.current;
      if (scrollTop + clientHeight >= scrollHeight - 48) {
        if (!scrollEndReached) {
          handleScrollEnd?.(snippetItem?.id ?? '');
          setScrollEndReached(true);
        }
      } else {
        setScrollEndReached(false);
      }
    }
  };

  return (
    <ClickAwayListener onClickAway={handleTooltipClose}>
      <Tooltip
        disableHoverListener
        onClose={handleTooltipClose}
        open={open}
        disableFocusListener
        disableTouchListener
        slotProps={{
          tooltip: {
            className:
              'px-0 pb-0 bg-transparent rounded-lg shadow-popperShadow',
          },
        }}
        title={
          <div className='flex flex-col rounded-lg bg-white h-[230px] w-[240px]'>
            <div className='flex p-4 h-[48px] justify-between items-center'>
              <span className='font-exo2 text-xs font-semibold text-textPrimary-100'>
                {snippetItem?.popperData?.title}
              </span>
              {snippetItem?.count && (
                <span className='font-exo2 text-sm font-bold text-blue-100'>
                  {snippetItem?.count}
                </span>
              )}
            </div>
            <div className='border border-solid border-borderColor' />
            <div
              className='flex flex-col p-3 pl-4 h-[182px] overflow-auto'
              onScroll={onScroll}
              ref={scrollRef}
            >
              {snippetItem?.popperData?.items?.map((items, index) => (
                <div
                  key={index}
                  className='flex py-[6px] space-x-3 items-center'
                >
                  <div className='flex'>
                    <ProfileImageContainer
                      imageUrl={items?.profileImage?.imageUrl ?? ''}
                      name={items?.name}
                      width={22}
                      imageType={items?.profileImage?.imageType}
                      height={22}
                      textSize='text-xs'
                      rounded='rounded-full'
                    />
                  </div>
                  <div className='w-[150px]'>
                    <span className='font-exo2 text-sm font-normal text-textPrimary-100'>
                      {items?.name}
                    </span>
                  </div>
                </div>
              ))}
              {isPaginationLoading && (
                <div className='flex justify-center py-2'>
                  <CircularProgress size={20} />
                </div>
              )}
            </div>
          </div>
        }
      >
        <div
          className={`flex flex-col items-center justify-between
                      h-[140px] z-10 rounded-2xl p-2
                    ${snippetItem?.popperData ? 'hover:bg-blue-400 cursor-pointer my-2' : ''}
                    ${open && 'bg-blue-400'}`}
          onClick={handleTooltipOpen}
        >
          <ProfileContainer snippetItem={snippetItem} />
          <ProfileLabel snippetItem={snippetItem} />
        </div>
      </Tooltip>
    </ClickAwayListener>
  );
};
