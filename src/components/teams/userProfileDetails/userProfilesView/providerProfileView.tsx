import { useTranslations } from 'next-intl';
import { editBlue } from '../../../../../public/assets/images';
import Image from 'next/image';
import { Grid } from '@mui/material';
import { DetailContainer } from '../detailContainer';
import { ProviderProfileViewProps } from '@/lib/models/providerProfileView';
import { useIsMobile } from '@/lib/appHooks/useIsMobile';
import { ProfileImageContainer } from '@/components/profileImageContainer';
import { ProviderRoleTypes } from '@/utils/enums';
import { SocialGraphSnippet } from '@/components/socialGraphSnippet';
import {
  AssignedPatients,
  AssignedProviders,
  getAssignedUsers,
  snippetData,
  snippetPhysicianData,
} from '@/utils/editUserUtils';
import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { StoreType } from '@/lib/redux/store';
import { GlobalStateModel } from '@/lib/models/globalStateModel';
import { capitalizeFirstLetter, hasPermissions } from '@/utils/helpers';
import { useRouter } from 'next/navigation';

export const ProviderProfileView = (props: ProviderProfileViewProps) => {
  const {
    providerDetails: {
      age,
      email,
      gender,
      imageUrl,
      name,
      patientsAssigned,
      phone,
      practice,
      subordinates,
      providerId,
    },
    isSubstitute = false,
    substituteSchedule,
    userRole,
  } = props || {};
  const t = useTranslations();
  const { isMobile } = useIsMobile();
  const [assignedPatients, setAssignedPatients] = useState<AssignedPatients[]>(
    [],
  );
  const [assignedProviders, setAssignedProviders] = useState<
    AssignedProviders[]
  >([]);
  const [loading, setIsLoading] = useState(true);

  useEffect(() => {
    onFetchAssignedUsers();
  }, []);

  const onFetchAssignedUsers = async () => {
    const { patients = [], providers = [] } =
      (await getAssignedUsers(providerId)) || {};

    setIsLoading(false);
    setAssignedPatients(patients);
    setAssignedProviders(providers);
  };

  const router = useRouter();

  const { userData, rolesConfig } = useSelector<StoreType, GlobalStateModel>(
    (state) => state.globalReducer,
  );

  const renderScheduleView = () => {
    if (substituteSchedule?.shiftDays.length) {
      return (
        <div className='xs:mt-6 mt-4 xs:w-full w-fit'>
          <DetailContainer>
            <div className='px-4 py-[14px] flex flex-col'>
              <span className='font-exo2 font-normal text-sm text-textSecondary-100'>{`${t('schedule')}:`}</span>
              <div className='flex items-center mt-2'>
                <span className='font-exo2 font-medium text-sm text-textPrimary-100'>{`${substituteSchedule?.shiftStartTime} - ${substituteSchedule?.shiftEndTime}`}</span>
                <span className='font-exo2 font-medium text-sm text-textSecondary-100 mx-4'>
                  |
                </span>
                <span className='font-exo2 font-medium text-sm text-textPrimary-100'>
                  {substituteSchedule?.shiftDays?.map((e) => e).join(', ')}
                </span>
              </div>
            </div>
          </DetailContainer>
        </div>
      );
    }
  };

  const renderDetailView = (
    title: string,
    subTitle: string,
    hasUnderline?: boolean,
  ) => {
    return (
      <div className='flex flex-col'>
        <span className='text-sm font-normal font-exo2 text-textSecondary-100'>
          {title}
        </span>
        <span
          className={`text-base font-normal font-exo2 text-textPrimary-100 mt-2 ${hasUnderline && 'underline'} w-[300px] xs:w-[100px] break-words`}
        >
          {subTitle}
        </span>
      </div>
    );
  };

  const handleViewDetail = () => {
    router.push(
      `/en/clinic/1/teams/edit-profile?userId=${providerId ?? ''}&providerType=${userRole.toString()}`,
    );
  };

  return (
    <div className='flex flex-1 flex-col py-4'>
      <div className='xs:bg-white xs:shadow-md xs:rounded-[14px] xs:border-solid xs:border-[1px] xs:border-borderColor xs:py-4 xs:px-1'>
        <Grid container>
          <Grid
            item
            xs={12}
            sm={12}
            md={6}
            lg={6}
          >
            <div className='flex flex-col'>
              <div className='flex xs:justify-between'>
                <div className='relative'>
                  <ProfileImageContainer
                    name={name}
                    imageUrl={imageUrl}
                  />
                  {isSubstitute && (
                    <div className='absolute right-2 top-2 bg-header w-8 h-6 rounded-[4px] flex items-center justify-center border-solid border-textPrimary-100 border-[1px]'>
                      <span className='font-exo2 text-sm font-medium text-textPrimary-100'>
                        {t('sub')}
                      </span>
                    </div>
                  )}
                </div>
                <div className='flex flex-col ml-4'>
                  <div className='flex items-start'>
                    <span className='font-exo2 text-2xl font-bold text-textPrimary-100 mr-4 xs:text-base break-words w-[6rem]'>
                      {name}
                    </span>
                    {((hasPermissions(
                      userData?.role,
                      'editOwnProfile',
                      rolesConfig,
                    ) &&
                      userData?.userId === providerId) ||
                      hasPermissions(
                        userData?.role,
                        `edit${capitalizeFirstLetter(userRole.toLowerCase())}Profile`,
                        rolesConfig,
                      )) && (
                      <Image
                        src={editBlue}
                        alt='editBlue'
                        className='cursor-pointer'
                        onClick={handleViewDetail}
                      />
                    )}
                  </div>
                  <span className='font-exo2 font-semibold text-sm text-textPrimary-100/60 mt-1'>
                    {practice}
                  </span>
                  {isMobile ? (
                    <div className='flex items-center mt-4'>
                      <div className='flex flex-col'>
                        <span className='font-exo2 font-normal text-sm text-textSecondary-100'>
                          {t('age')}
                        </span>
                        <span className='font-exo2 font-normal text-sm text-textPrimary-100'>
                          {age}
                        </span>
                      </div>
                      <div className='flex flex-col ml-12'>
                        <span className='font-exo2 font-normal text-sm text-textSecondary-100'>
                          {t('gender')}
                        </span>
                        <span className='font-exo2 font-normal text-sm text-textPrimary-100'>
                          {gender}
                        </span>
                      </div>
                    </div>
                  ) : (
                    <>
                      <span className='font-exo2 font-medium text-sm text-textSecondary-100 mt-4'>
                        {`${t('age')}: ${age}`}
                      </span>
                      <span className='font-exo2 font-medium text-sm text-textSecondary-100 mt-2'>
                        {`${t('gender')}: ${gender}`}
                      </span>
                    </>
                  )}
                </div>
              </div>
              {!isMobile && isSubstitute && renderScheduleView()}
            </div>
          </Grid>
          <Grid
            item
            xs={12}
            sm={12}
            md={6}
            lg={6}
            className='xs:mt-5 flex justify-end sm:justify-start sm:mt-2'
          >
            <SocialGraphSnippet
              snippetData={
                loading
                  ? []
                  : userRole === ProviderRoleTypes.physician
                    ? snippetPhysicianData(
                        assignedProviders,
                        assignedPatients,
                        name,
                        imageUrl,
                      )
                    : snippetData(
                        assignedProviders,
                        assignedPatients,
                        name,
                        imageUrl,
                      )
              }
              isLoading={loading}
              title={t('practiceConnections')}
            />
          </Grid>
        </Grid>
      </div>
      {isMobile && isSubstitute && renderScheduleView()}
      {isMobile ? (
        <div className='mt-6' />
      ) : (
        <div className='my-10 px-[70px] bg-borderColor h-[1px] w-full' />
      )}
      <DetailContainer label={t('additionalInfo')}>
        <div className='flex justify-between'>
          <div className='flex w-1/2 py-4 flex-col pl-[53px] xs:pl-[20px] border-solid border-r-[1px] border-borderColor border-l-0 border-t-0 border-b-0'>
            {renderDetailView(t('email'), email)}
            <div className='mt-4' />
            {renderDetailView(t('phone'), phone)}
          </div>
          <div className='flex w-1/2 py-4 flex-col pl-[53px] xs:pl-[20px]'>
            {renderDetailView(
              t('patientsAssigned'),
              patientsAssigned.toString(),
            )}
            <div className='mt-4' />
            {renderDetailView(
              isSubstitute
                ? t('substitutingFor')
                : userRole === ProviderRoleTypes.physician
                  ? t('subordinates')
                  : t('physicians'),
              subordinates.toString(),
            )}
          </div>
        </div>
      </DetailContainer>
    </div>
  );
};
