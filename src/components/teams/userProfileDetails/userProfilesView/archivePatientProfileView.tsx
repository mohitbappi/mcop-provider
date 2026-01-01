import { useIsMobile } from '@/lib/appHooks/useIsMobile';
import { useTranslations } from 'next-intl';
import {
  chatBlue,
  viewDetails,
  deleteIcon,
  unarchive,
} from '../../../../../public/assets/images';
import { OpStatsCard } from '../userProfileCards/opStatsCard';
import Image from 'next/image';
import { CircularProgress, Grid } from '@mui/material';
import { DetailContainer } from '../detailContainer';
import { getDateFormattedFromString } from '@/utils/helpers';
import { useState } from 'react';
import { ProfileImageContainer } from '@/components/profileImageContainer';
import { DetailCardProps } from '@/lib/models/detailCard';
import { useRouter } from 'next/navigation';
import { ProviderRoleTypes } from '@/utils/enums';
import { DUMMY_CLINIC_ID } from '@/utils/constants';

export const ArchivePatientProfileView = (props: DetailCardProps) => {
  const {
    details: {
      patientId,
      imageUrl,
      name,
      designation,
      age,
      gender,
      dob,
      physicianName = '',
      pocName = '',
      treatmentStartDate = '',
    },
    onDeletePatient,
    onUnarchivePatient,
    updateStatusLoading = false,
  } = props || {};
  const t = useTranslations();
  const { isMobile } = useIsMobile();
  const [isDeleteClicked, setIsDeleteClicked] = useState(false);
  const router = useRouter();

  const renderDeleteIcon = () => {
    return (
      <div
        className={`flex items-center cursor-pointer ${updateStatusLoading && 'opacity-50'}`}
        onClick={
          updateStatusLoading
            ? () => {}
            : () => {
                onDeletePatient?.();
                setIsDeleteClicked(true);
              }
        }
      >
        {updateStatusLoading && isDeleteClicked ? (
          <CircularProgress size={20} />
        ) : (
          <Image
            src={deleteIcon}
            alt='deleteIcon'
          />
        )}
        <span className='ml-4 text-red-100 font-exo2 font-normal text-base'>
          {t('deleteProfile')}
        </span>
      </div>
    );
  };

  const renderUnarchiveIcon = () => {
    return (
      <div
        className={`flex items-center cursor-pointer xs:ml-0 ml-8 ${updateStatusLoading && 'opacity-50'}`}
        onClick={
          updateStatusLoading
            ? () => {}
            : () => {
                onUnarchivePatient?.();
                setIsDeleteClicked(false);
              }
        }
      >
        {updateStatusLoading && !isDeleteClicked ? (
          <CircularProgress size={20} />
        ) : (
          <Image
            src={unarchive}
            alt='unarchive'
          />
        )}
        <span className='ml-4 text-textPrimary-100 font-exo2 font-normal text-base'>
          {t('unarchive')}
        </span>
      </div>
    );
  };

  const handleViewDetail = () => {
    router.push(
      `/en/clinic/1/teams/edit-profile?userId=${patientId ?? ''}&providerType=${ProviderRoleTypes.patient.toString()}`,
    );
  };

  return (
    <div className='flex flex-col'>
      <div className={`flex flex-col mt-5 xs:px-0 px-[30px] flex-1`}>
        <DetailContainer>
          <Grid container>
            <Grid
              item
              xs={12}
              lg={6}
              md={6}
              sm={6}
            >
              <div className='py-4 pl-6 flex'>
                <ProfileImageContainer
                  name={name}
                  imageUrl={imageUrl}
                  imageType='PATIENT'
                />
                <div className='flex flex-col ml-8'>
                  <div className='flex items-center'>
                    <span className='font-exo2 text-base font-semibold text-textPrimary-100 mr-8'>
                      {name}
                    </span>
                  </div>
                  <span
                    className={`font-exo2 font-normal text-sm text-textPrimary-100/70 mt-3`}
                  >
                    {designation}
                  </span>
                  <span
                    className={`font-exo2 font-normal text-sm text-textPrimary-100/70 mt-3`}
                  >
                    {`${t('age')}: ${age} | ${t('gender')}: ${gender}`}
                  </span>
                  <span
                    className={`font-exo2 font-normal text-sm text-textPrimary-100/70 mt-3`}
                  >
                    {`${t('dob')}: ${dob}`}
                  </span>
                </div>
              </div>
            </Grid>
            <Grid
              item
              xs={12}
              lg={6}
              md={6}
              sm={6}
              className='pt-4 flex items-start xs:mb-4'
            >
              <Grid
                container
                className='flex items-end pr-6 xs:justify-center xs:self-center xs:px-6'
              >
                <Grid
                  item
                  xs={6}
                  lg={12}
                  md={12}
                  sm={12}
                  className='flex justify-end xs:justify-start xs:mr-0 mr-[55px] cursor-pointer'
                  onClick={() =>
                    router.push(
                      `/en/clinic/${DUMMY_CLINIC_ID}/communication?patient_id=${patientId}`,
                    )
                  }
                >
                  <div className='flex items-center'>
                    <Image
                      src={chatBlue}
                      alt='chatBlue'
                    />
                    <span className='ml-2 font-exo2 font-medium text-sm text-blue-100'>
                      {t('chatHistory')}
                    </span>
                  </div>
                </Grid>
                <Grid
                  item
                  xs={6}
                  lg={12}
                  md={12}
                  sm={12}
                  className='flex justify-end cursor-pointer'
                >
                  <div
                    className='flex items-center mt-6 xs:mt-0'
                    onClick={handleViewDetail}
                  >
                    <Image
                      src={viewDetails}
                      alt='viewDetails'
                    />
                    <span className='ml-2 font-exo2 font-medium text-sm text-blue-100'>
                      {t('viewDetailedProfile')}
                    </span>
                  </div>
                </Grid>
              </Grid>
            </Grid>
          </Grid>
        </DetailContainer>
        {isMobile ? (
          <div className='mt-6' />
        ) : (
          <div className='mt-8 mb-4 px-[70px] bg-borderColor h-[1px] w-full' />
        )}
        <OpStatsCard
          physicianName={physicianName}
          pocName={pocName}
          treatmentStartDate={getDateFormattedFromString(
            treatmentStartDate,
            'DD MMM, YYYY',
          )}
          horizontalPadding='px-[77px] xs:px-4'
        />
      </div>
      {/* Todo:- Removed it for now will use it on some other screen. */}
      {/* {isMobile ? (
        <div className='flex flex-col fixed bottom-0 left-0 right-0'>
          <div className='py-5 px-5'>{renderUnarchiveIcon()}</div>
          <div className='mx-8 h-[1px] bg-borderColor' />
          <div className='py-5 px-5'>{renderDeleteIcon()}</div>
        </div>
      ) : (
        <div className='flex items-center justify-end mt-8 mr-8'>
          {renderDeleteIcon()}
          {renderUnarchiveIcon()}
        </div>
      )} */}
    </div>
  );
};
