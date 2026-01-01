import { useTranslations } from 'next-intl';
import { DetailContainer } from '../detailContainer';
import { useIsMobile } from '@/lib/appHooks/useIsMobile';
import { OpStatsCardProps } from '@/lib/models/opStatsCard';

export const OpStatsCard = (props: OpStatsCardProps) => {
  const {
    horizontalPadding = 'px-[35px]',
    physicianName,
    pocName,
    treatmentStartDate,
  } = props || {};
  const t = useTranslations();
  const { isMobile } = useIsMobile();

  const buildDetailView = (
    title: string,
    subTitle: string,
    hasUnderline?: boolean,
  ) => {
    return (
      <div className='flex flex-col w-[110px]'>
        <span className='text-sm font-normal font-exo2 text-textSecondary-100'>
          {title}
        </span>
        <span
          className={`text-base font-normal font-exo2 text-textPrimary-100 mt-2 ${hasUnderline && 'underline'} break-words`}
        >
          {subTitle}
        </span>
      </div>
    );
  };

  return (
    <DetailContainer
      className='mt-4'
      label={t('opStats')}
      hasAccordion={isMobile}
      defaultExpanded
    >
      <div className={`flex justify-between py-[23px] ${horizontalPadding}`}>
        {buildDetailView(t('surgeryDate'), treatmentStartDate)}
        {buildDetailView(t('assignedPOC'), pocName)}
        {buildDetailView(t('surgeon'), physicianName)}
      </div>
    </DetailContainer>
  );
};
