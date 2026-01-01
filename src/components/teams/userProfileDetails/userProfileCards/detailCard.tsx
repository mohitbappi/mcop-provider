import { DetailContainer } from '../detailContainer';
import Image from 'next/image';
import { editBlue } from '../../../../../public/assets/images';
import { useTranslations } from 'next-intl';
import { ProfileImageContainer } from '@/components/profileImageContainer';
import { DetailCardProps } from '@/lib/models/detailCard';
import { useRouter } from 'next/navigation';
import { ProviderRoleTypes } from '@/utils/enums';
import { hasPermissions } from '@/utils/helpers';
import { useSelector } from 'react-redux';
import { StoreType } from '@/lib/redux/store';
import { GlobalStateModel } from '@/lib/models/globalStateModel';

export const DetailCard = (props: DetailCardProps) => {
  const {
    details: {
      patientId,
      imageUrl,
      name,
      designation,
      pod,
      age,
      gender,
      lastTrajectoryScore = 0,
      trajectoryScore = 0,
    },
  } = props || {};
  const t = useTranslations();
  const router = useRouter();

  const { userData, rolesConfig } = useSelector<StoreType, GlobalStateModel>(
    (state) => state.globalReducer,
  );
  const handleViewDetail = () => {
    router.push(
      `/en/clinic/1/teams/edit-profile?userId=${patientId ?? ''}&providerType=${ProviderRoleTypes.patient.toString()}`,
    );
  };

  return (
    <DetailContainer>
      <div className='py-2 flex justify-center'>
        <div className='relative'>
          <ProfileImageContainer
            name={name}
            imageUrl={imageUrl}
            imageType='PATIENT'
          />
          <div
            className={`absolute bottom-0 left-0 right-0 ${trajectoryScore >= lastTrajectoryScore ? 'bg-green-200' : 'bg-red-200'} w-full h-8 rounded-bl-2xl rounded-br-2xl flex items-center justify-center`}
          >
            <span className='font-exo2 text-xs font-bold text-white'>
              {trajectoryScore >= lastTrajectoryScore
                ? t('recoveryImproving')
                : t('recoveryDeclining')}
            </span>
          </div>
        </div>
        <div className='flex flex-col ml-8'>
          <div className='flex items-center w-[175px] xs:w-[144px]'>
            <span className='font-exo2 text-base font-semibold text-textPrimary-100 xs:mr-4 mr-8 w-[155px] whitespace-nowrap overflow-hidden text-ellipsis'>
              {name}
            </span>
            {hasPermissions(
              userData?.role,
              'editPatientProfile',
              rolesConfig,
            ) && (
              <Image
                className='cursor-pointer'
                onClick={handleViewDetail}
                src={editBlue}
                alt='editBlue'
              />
            )}
          </div>
          <span
            className={`font-exo2 font-normal text-base text-textPrimary-100/70 mt-3`}
          >
            {`${designation} | ${t('pod')} - ${pod}`}
          </span>
          <span
            className={`font-exo2 font-normal text-base text-textPrimary-100/70 mt-3`}
          >
            {`${t('age')}: ${age} | ${t('gender')}: ${gender}`}
          </span>
          <div className='bg-recovery-gradient py-1 px-2 rounded-lg flex items-center justify-center mt-3'>
            <span className='text-white xs:text-sm text-base font-semibold font-exo2'>{`${t('recoveryScore')}: ${trajectoryScore === null ? '-' : `${trajectoryScore}%`}`}</span>
          </div>
        </div>
      </div>
    </DetailContainer>
  );
};
