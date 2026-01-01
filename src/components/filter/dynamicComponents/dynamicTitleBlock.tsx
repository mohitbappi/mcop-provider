import { DynamicTitleBlockProps } from '@/lib/models/filter';
import { useTranslations } from 'next-intl';

export const DynamicTitleBlock = ({ label }: DynamicTitleBlockProps) => {
  const t = useTranslations();
  return (
    <div className='pl-8 py-5 space-y-3 border-b border-t-0 border-l-0 border-r-0 border-solid border-borderColor'>
      <span className='font-exo2 text-base font-semibold m-0 text-textPrimary-100'>
        {t(label)}
      </span>
    </div>
  );
};
