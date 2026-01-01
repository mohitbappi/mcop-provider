import { GradientButton } from '@/components/button';
import Image from 'next/image';
import { eduEmptyView } from '../../../../public/assets/images';
import { useTranslations } from 'next-intl';
import { EduResourceTypes } from '@/utils/enums';
import { emptyScreenData } from '@/utils/eduResourcesUtils';

interface EmptyViewProps {
  onAddResource: () => void;
  currentTab: EduResourceTypes;
}

export const EmptyView = (props: EmptyViewProps) => {
  const { onAddResource, currentTab } = props || {};
  const t = useTranslations();

  const { title, content, button } = emptyScreenData(currentTab, t);

  return (
    <div className='flex mt-15 mb-[122px] mx-12 bg-white border-solid border-borderColor border-[1px] rounded-lg gap-20'>
      <div className='flex flex-col justify-start px-12 pt-24 pb-24'>
        <div className='flex flex-col mb-8'>
          <span className='font-exo2 font-semibold text-5xl text-textPrimary-100 mb-4'>
            {t('startBuildingYour')}
          </span>
          <span className='font-exo2 font-semibold text-5xl text-textPrimary-100'>
            {title}
          </span>
        </div>
        <div className='flex flex-col w-[303px] mb-[33px]'>
          <span className='font-exo2 font-medium text-base text-textSecondary-100'>
            {content}
          </span>
        </div>
        <div className='flex'>
          <GradientButton
            label={button}
            onClick={onAddResource}
          />
        </div>
      </div>
      <div className='flex h-[466px] items-center '>
        <Image
          src={eduEmptyView}
          alt='eduEmptyView'
        />
      </div>
    </div>
  );
};
