import { ProfileImageContainer } from '@/components/profileImageContainer';
import Image from 'next/image';
import { close, viewAll } from '../../../../public/assets/images';
import { useTranslations } from 'next-intl';
import { useState } from 'react';

interface UserProfilesComponentProps {
  userProfileList: UserProfileList[];
  imageType?: 'default' | 'PROVIDER' | 'PATIENT';
}

export interface UserProfileList {
  imageUrl: string;
  name: string;
  surgeryType?: string;
  contact?: string;
  assignedTo?: string;
}

export const UserProfilesComponent = (props: UserProfilesComponentProps) => {
  const { userProfileList, imageType = 'PROVIDER' } = props || {};
  const t = useTranslations();
  const [selectedUserIndex, setSelectedUserIndex] = useState<number | null>(
    null,
  );
  const [isViewAll, setIsViewAll] = useState(false);

  return (
    <div className={`flex ${isViewAll ? 'items-start' : 'items-end'}`}>
      <div
        className={`flex flex-wrap items-center ${isViewAll ? 'max-w-[528px]' : 'max-w-[230px]'}`}
      >
        {[
          ...(isViewAll ? userProfileList : userProfileList.slice(0, 11)),
          { name: 'viewAll', imageUrl: '' },
        ].map((profile, ind) => {
          if (profile.name === 'viewAll') {
            if (!isViewAll) {
              return (
                <div
                  className={`${ind>0 ? 'ml-[-10px]':'ml-0'} mt-[26px] cursor-pointer`}                  onClick={() => setIsViewAll(!isViewAll)}
                >
                  <Image
                    src={viewAll}
                    alt='viewAll'
                  />
                </div>
              );
            }

            return <></>;
          }

          return (
            <div
              className={`${isViewAll ? 'mr-2' : ind>0 ? 'ml-[-10px]':'ml-0'} mt-5 relative`}
            >
              <div
                onClick={() => {
                  setSelectedUserIndex(ind);
                }}
                className='cursor-pointer'
              >
                <ProfileImageContainer
                  imageUrl={profile.imageUrl}
                  name={profile.name ?? ''}
                  rounded='rounded-full'
                  height={44}
                  width={44}
                  textSize='text-[10px]'
                  imageType={imageType}
                  imageAlreadyFetchedFromS3={profile.imageUrl?.includes(
                    process.env.NEXT_PUBLIC_PATIENT_S3_BUCKET ?? '',
                  )}
                />
              </div>
              {selectedUserIndex === ind && (
                <div className='bg-white absolute z-50 top-12 left-0 right-2 bottom-2 flex flex-col shadow-popperShadow rounded-md pb-[24px] pl-6 pt-2 pr-2 w-[242px] h-[244px]'>
                  <div
                    className='flex justify-end cursor-pointer'
                    onClick={() => setSelectedUserIndex(null)}
                  >
                    <Image
                      src={close}
                      alt='close'
                    />
                  </div>
                  <div className='flex items-center overflow-hidden'>
                    <ProfileImageContainer
                      imageUrl={
                        userProfileList[selectedUserIndex ?? 0].imageUrl
                      }
                      name={userProfileList[selectedUserIndex ?? 0].name}
                      rounded='rounded-full'
                      height={44}
                      width={44}
                      textSize='text-[10px]'
                      imageType={imageType}
                    />
                    <span className='ml-[10px] text-textPrimary-100 font-normal text-base w-[170px] break-words'>
                      {userProfileList[selectedUserIndex ?? 0].name}
                    </span>
                  </div>
                  <span className='text-textSecondary-100 font-normal text-base mt-4'>
                    {t('surgeryType')}
                    <span className='text-textPrimary-100'>{` : ${userProfileList[selectedUserIndex ?? 0].surgeryType}`}</span>
                  </span>
                  <span className='text-textSecondary-100 font-normal text-base mt-4'>
                    {t('contact')}
                    <span className='text-textPrimary-100'>{` : ${userProfileList[selectedUserIndex ?? 0].contact}`}</span>
                  </span>
                  <span className='text-textSecondary-100 font-normal text-base mt-4'>
                    {t('assignedTo')}
                    <span className='text-textPrimary-100'>{` : ${userProfileList[selectedUserIndex ?? 0].assignedTo}`}</span>
                  </span>
                </div>
              )}
            </div>
          );
        })}
      </div>
      <span
        className={`cursor-pointer ml-2 font-exo2 font-normal text-sm text-blue-100 ${isViewAll ? 'mt-8' : 'mb-[18px]'} min-w-[60px]`}
        onClick={() => setIsViewAll(!isViewAll)}
      >
        {isViewAll ? t('viewLess') : t('viewAll')}
      </span>
    </div>
  );
};
