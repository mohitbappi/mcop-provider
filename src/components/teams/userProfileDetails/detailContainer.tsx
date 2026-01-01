import { PopupMenu } from '@/components/popupMenu';
import { DetailContainerProps } from '@/lib/models/detailContainer';
import Image from 'next/image';
import { arrowGrey } from '../../../../public/assets/images';
import { useEffect, useState } from 'react';
import { Grid } from '@mui/material';

export const DetailContainer = (props: DetailContainerProps) => {
  const {
    children,
    label = '',
    className = '',
    hasPopupMenu = false,
    options,
    defaultExpanded = false,
    hasAccordion = false,
    onSelectValue,
  } = props || {};
  const [isExpanded, setIsExpanded] = useState(false);

  useEffect(() => {
    setIsExpanded(defaultExpanded);
  }, [defaultExpanded]);

  return (
    <div
      className={`flex flex-col rounded-2xl border-solid border-borderColor border-[1px] bg-white w-full ${className}`}
    >
      {!!label && (
        <div
          className='flex items-center justify-between xs:cursor-pointer'
          onClick={() => (hasAccordion ? setIsExpanded(!isExpanded) : {})}
        >
          <div
            className={`bg-textSecondary-200 py-2 w-full flex items-center px-4 ${!hasPopupMenu && 'justify-center'} ${hasAccordion && !isExpanded ? 'rounded-2xl' : 'rounded-tl-2xl rounded-tr-2xl'} border-solid border-borderColor ${hasAccordion && !isExpanded ? 'border-b-0' : 'border-b-[1px]'} border-t-0 border-l-0 border-r-0`}
          >
            <Grid container>
              <Grid
                item
                xs={4}
                md={4}
                sm={4}
                lg={4}
              >
                <div onClick={(e) => e.stopPropagation()}>
                  {hasPopupMenu && (
                    <PopupMenu
                      onSelectValue={onSelectValue}
                      options={options ?? []}
                    />
                  )}
                </div>
              </Grid>
              <Grid
                item
                xs={4}
                md={4}
                sm={4}
                lg={4}
                className='flex justify-center items-center'
              >
                <span
                  className={`font-exo2 font-semibold text-sm text-textPrimary-100/70`}
                >
                  {label}
                </span>
              </Grid>
              <Grid
                item
                xs={4}
                md={4}
                sm={4}
                lg={4}
                className='flex justify-end items-center'
              >
                {hasAccordion ? (
                  <Image
                    className={`duration-200 ease-linear ${!isExpanded && 'transform rotate-180'}`}
                    src={arrowGrey}
                    alt='arrowGrey'
                  />
                ) : (
                  <div></div>
                )}
              </Grid>
            </Grid>
          </div>
        </div>
      )}
      <div
        className={
          hasAccordion && label
            ? `overflow-hidden transition-all duration-200 ease-in-out ${isExpanded ? 'max-h-screen' : 'max-h-0'}`
            : ''
        }
      >
        {children}
      </div>
    </div>
  );
};
