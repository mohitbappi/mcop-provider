import { FilterContainerProps } from '@/lib/models/filterContainer';
import { Tooltip } from '@mui/material';
import { useTranslations } from 'next-intl';
import Image from 'next/image';
import { analyticsGrey, listGrey } from '../../../../public/assets/images';

export const FilterContainer = (props: FilterContainerProps) => {
  const {
    children,
    hasListTooltip = false,
    title,
    inFocus = false,
  } = props || {};
  const t = useTranslations();

  return (
    <div
      className={`flex xs:flex-col sm:flex-col mx:flex-row mx:items-center
        p-4 mx:pr-20 border-solid border-[1px] border-borderColor rounded-2xl w-full mx:w-fit ${inFocus ? 'bg-blue-100/10' : 'bg-white'}`}
    >
      <div className='flex items-center mb-2 mx:mb-0'>
        {hasListTooltip && (
          <Tooltip
            title={t('filterAffectsProvidersList')}
            arrow
            placement='top-start'
            slotProps={{
              tooltip: {
                className:
                  'font-exo2 text-white text-xs font-medium bg-black rounded-lg px-2 py-3',
              },
            }}
          >
            <Image
              src={listGrey}
              alt='listGrey'
              className='mr-2.5 xs:h-5 xs:w-5 h-6 w-6'
            />
          </Tooltip>
        )}
        <Tooltip
          title={t('filtersAffectsGraph')}
          arrow
          placement='top-start'
          slotProps={{
            tooltip: {
              className:
                'font-exo2 text-white text-xs font-medium bg-black rounded-lg px-2 py-3',
            },
          }}
        >
          <Image
            src={analyticsGrey}
            alt='analyticsGrey'
            className='mr-2.5 xs:h-5 xs:w-5 h-6 w-6'
          />
        </Tooltip>
        <span className='font-exo2 font-normal text-textPrimary-100 text-base xs:text-[0.9rem] mr-2.5'>
          {title}
        </span>
      </div>
      {children}
    </div>
  );
};
