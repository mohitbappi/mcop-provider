import { ModalComponent } from '@/components/modal';
import { ProfileImageContainer } from '@/components/profileImageContainer';
import { ModalRefProps } from '@/lib/models/modalComponent';
import { ViewPeopleModalProps } from '@/lib/models/viewPeopleModal';
import { getFirstName } from '@/utils/helpers';
import { useTranslations } from 'next-intl';
import { forwardRef, useEffect } from 'react';

const viewPeopleModal = (
  props: ViewPeopleModalProps,
  ref: React.Ref<ModalRefProps | undefined>,
) => {
  const { peopleList } = props || {};
  const t = useTranslations();

  return (
    <ModalComponent
      ref={ref}
      title={t('peopleInChat')}
      verticalPadding='pt-0'
      horizontalPadding='pl-8 pr-[93px]'
      width='w-[765px]'
      height='h-[443px]'
    >
      <div className='flex flex-col relative'>
        <div className='flex flex-1 items-center justify-between w-[730px] xs:w-full fixed bg-white py-3 pr-[120px] xs:pr-[13%]'>
          <span className='font-exo2 font-semibold text-sm text-textPrimary-100'>
            {t('people')}
          </span>
          <span className='font-exo2 font-semibold text-sm text-textPrimary-100'>
            {t('lastViewed')}
          </span>
        </div>
        <div className='flex flex-col overflow-scroll mt-11'>
          {peopleList.map((people, ind) => {
            const { image, lastViewed, name, role } = people || {};

            return (
              <div
                key={ind}
                className='flex items-center justify-between mb-4'
              >
                <div className='flex items-center'>
                  <ProfileImageContainer
                    imageUrl={image}
                    name={getFirstName(name)}
                    height={40}
                    width={40}
                    rounded='rounded-full'
                    textSize='text-sm'
                  />
                  <div className='flex flex-col ml-4'>
                    <span className='font-exo2 font-bold text-base text-textPrimary-100'>
                      {name}
                    </span>
                    <span className='font-exo2 font-medium text-sm text-textPrimary-100/70'>
                      {role}
                    </span>
                  </div>
                </div>
                <span className='font-exo2 font-medium text-sm text-textPrimary-100/70'>
                  {lastViewed}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </ModalComponent>
  );
};

export const ViewPeopleModal = forwardRef(viewPeopleModal);
