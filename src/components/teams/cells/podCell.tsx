import { GradientProgressBar } from '@/components/gradientProgressBar';
import { useIsTablet } from '@/lib/appHooks/useIsMobile';
import { normalisePOD } from '@/utils/helpers';
import { useTranslations } from 'next-intl';

interface PodCellProps {
  pod: number | undefined | null;
  width?: number;
  isArchivedView?: boolean;
  textSize?: string;
  showCancelled?: boolean;
}

export const PodCell = ({
  pod,
  textSize = 'text-base',
  width = 196,
  isArchivedView = false,
  showCancelled = false,
}: PodCellProps) => {
  const podValue: number = normalisePOD(pod);
  const t = useTranslations();
  const isTablet = useIsTablet();

  const textSizeFixed = isTablet ? 'text-base' : textSize;

  return (
    <div className={`flex flex-col space-y-1 w-[${width}px]`}>
      <span
        className={`font-exo2 font-normal ${textSizeFixed} text-textPrimary-100 xs:text-center`}
      >
        {showCancelled ? t('cancelled') : `${podValue} days`}
      </span>
      {!isArchivedView && !showCancelled && (
        <GradientProgressBar
          value={podValue ?? 0}
          className='xs:hidden sm:hidden md:block'
        />
      )}
    </div>
  );
};
