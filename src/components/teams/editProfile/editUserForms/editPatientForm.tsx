'use client';

import { Button, GradientButton } from '@/components/button';
import { DatePicker } from '@/components/datePicker';
import { InputField } from '@/components/inputField';
import { ProfileImageContainer } from '@/components/profileImageContainer';
import { SocialGraphSnippet } from '@/components/socialGraphSnippet';
import { Divider } from '@mui/material';
import dayjs from 'dayjs';
import { useTranslations } from 'next-intl';
import Image from 'next/image';
import {
  alertRed,
  chatBlue,
  deleteIcon,
  infoIcon,
  profileEditIcon,
  unarchive,
} from '../../../../../public/assets/images';
import { getSurgeryType } from '@/utils/addUserUtils';
import ToggleSwitch from '@/components/toggleSwitch';
import {
  ContactNumberField,
  DobField,
  EmailField,
  FirstNameField,
  GenderField,
  LastNameField,
} from '@/components/teams/inputFields';
import { FormFields, ProfileState, ProviderRoleTypes } from '@/utils/enums';
import { FC, useEffect, useRef, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { StoreType } from '@/lib/redux/store';
import { EditUserStateModel } from '@/lib/models/editUserStateModel';
import { isAnyFieldChange } from '@/utils/editUserUtils';
import { capitalizeFirstLetter, getSurgeryLocation } from '@/utils/helpers';
import {
  onMoveToArchive,
  onSetLocalImageUrl,
  onSetProfileImage,
  onArchivedSuccess,
  onDeletePatientData,
  onEditProfile,
  onFetchPatientInfo,
} from '@/lib/redux/editUserSlice/editUserSlice';
import { SnippetItemModel } from '@/lib/models/socialGraphSnippet';
import { EditPatientFormSkeleton } from './editPatientFormSkeleton';
import { Amplify } from 'aws-amplify';
import { AWS_CONFIG } from '@/aws-config';
import { uploadData } from 'aws-amplify/storage';
import { ConfirmationModal } from '@/components/teams/editProfile';
import { ModalRefProps } from '@/lib/models/modalComponent';
import { useRouter } from 'next/navigation';
import {
  EditPatientFormProps,
  ProfileImageConfigState,
} from '@/lib/models/editUserForm';
import { ToastMessage } from '@/components/toastMessage';
import { setProfileState } from '@/lib/redux/teamsManagementSlice/teamsManagementSlice';
import { DUMMY_CLINIC_ID } from '@/utils/constants';
import { CustomDropdown } from '@/components/customDropdown';
import { Option } from '@/lib/models/customDropdown';
import { INPUT_WIDTH } from '@/utils/constants'
import { MIN_INPUT_WIDTH } from '@/utils/constants'
import { useIsMobile ,useIsTablet} from '@/lib/appHooks/useIsMobile';

export const EditPatientForm: FC<EditPatientFormProps> = ({
  onHandleField,
  onGetPhysicians,
  onSearchPhysicians,
  userId,
}) => {
  const dispatch = useDispatch();
  const state = useSelector<StoreType, EditUserStateModel>(
    (state) => state.editUserReducer,
  );
  const router = useRouter();
  const t = useTranslations();
  const moveToArchiveModalRef = useRef<ModalRefProps>(null);
  const deleteModalRef = useRef<ModalRefProps>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const {isMobile}= useIsMobile();
  const { isTablet } = useIsTablet();
  const [profileImageConfig, setProfileImageConfig] =
    useState<ProfileImageConfigState>({ file: undefined, path: '' });

  const handleUploadClick = (val: any) => {
    setTimeout(() => {
      fileInputRef.current?.click();
    }, 300);
  };
  const {
    firstName,
    lastName,
    gender,
    email,
    dob,
    contactNumber,
    emergencyContactName,
    emergencyContactNumber,
    surgeryType,
    surgeryLocation,
    surgeon,
    surgeryDate,
    assignedPoc,
    patientDetails,
    editUserState: {
      isLoading,
      physicians,
      pocs,
      paginationLoading,
      isEditUserLoading,
      isArchived,
      isActive,
      patientProfileImageUrl,
      physicianProfileImageUrl,
      pocProfileImageUrl,
      localImageUrl,
      moveToArchive,
      archivedSuccess,
    },
  } = state;

  useEffect(() => {
    dispatch(onFetchPatientInfo(userId));
    onGetPhysicians(ProviderRoleTypes.physician);
    onGetPhysicians(ProviderRoleTypes.poc);
  }, []);

  useEffect(() => {
    if (patientDetails) {
      dispatch(
        setProfileState({
          selectedProfileState: isActive
            ? ProfileState.active
            : ProfileState.pending,
          translation: t,
          dispatch,
          router,
        }),
      );
    }
  }, [isActive]);

  const getSelectedSurgeryType = (): Option[] => {
    if (surgeryType?.value === 'TKR') {
      return [{ label: t('tkr'), id: 'TKR' }];
    } else if (surgeryType?.value === 'THR') {
      return [{ label: t('thr'), id: 'THR' }];
    }
    return [{ label: '', id: '' }];
  };

  const getSelectedSurgeryLocation = (): Option[] => {
    const surgeryLocations: Option[] = getSurgeryLocation(t, surgeryType.value);

    const selectedOption = surgeryLocations.find(
      // @ts-ignore
      (option) => option?.id === surgeryLocation.value,
    );

    return selectedOption ? [selectedOption] : [];
  };

  const pocSnippet: SnippetItemModel[] = assignedPoc.value
    ? [
        {
          id: ProviderRoleTypes.poc.toString(),
          title: 'POC',
          subTitle: `(${assignedPoc.value})`,
          size: 'md',
          profileImage: {
            imageType: 'PROVIDER',
            imageUrl: pocProfileImageUrl,
          } as const,
        },
      ]
    : [];

  const snippetData: SnippetItemModel[] = [
    {
      id: ProviderRoleTypes.patient.toString(),
      isActive: true,
      title: `${firstName.value} ${lastName.value}`,
      profileImage: {
        imageType: 'PATIENT',
        imageUrl: patientProfileImageUrl,
      },
    },
    ...pocSnippet,
    {
      id: ProviderRoleTypes.physician.toString(),
      title: t('physician'),
      subTitle: `(${surgeon.value})`,
      size: 'sm',
      profileImage: {
        imageType: 'PROVIDER',
        imageUrl: physicianProfileImageUrl,
      },
    },
  ];

  const handleSave = () => {
    dispatch(
      onEditProfile({
        userRole: ProviderRoleTypes.patient,
        prevState: state,
        userId,
      }),
    );

    if (profileImageConfig.file) {
      uploadFileOnS3(profileImageConfig.path, profileImageConfig.file);
    }
  };

  const uploadFileOnS3 = (fileKey: string, file: File) => {
    Amplify.configure({
      ...(AWS_CONFIG as any),
      Storage: {
        S3: {
          bucket: process.env.NEXT_PUBLIC_PATIENT_S3_BUCKET ?? '',
          region: process.env.NEXT_PUBLIC_S3_REGION ?? '',
        },
      },
    });

    const result = uploadData({
      path: fileKey,
      data: file,
    });

    return result;
  };

  const handleArchiveToastClose = () => {
    dispatch(onArchivedSuccess(false));
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    const timestamp = Date.now();

    if (file) {
      dispatch(onSetLocalImageUrl(URL.createObjectURL(file)));
      const path = `profile_images/${userId}_${timestamp}.jpg`;
      dispatch(
        onSetProfileImage({
          profileImage: path,
          providerType: ProviderRoleTypes.patient,
        }),
      );
      setProfileImageConfig({ file, path: `public/${path}` });
    }
  };

  const handleGoToArchive = () => {
    router.push('/en/clinic/1/teams?is_archived=true');
  };

  if (isLoading) {
    return <EditPatientFormSkeleton />;
  }

  return (
    <>
      <div className='md:flex justify-between xs:w-full'>
        <div className='flex w-full sm:w-full m:w-full mx:w-1/2 md:w-1/2 lg:w-1/2 flex-col md:p-8 lg:p-12 p-8 xs:border-none sm:border-none xs:p-8 md:border-solid border-r-[1px] border-l-0 border-t-0 border-b-0 border-borderColor'>
          <div className='flex w-full gap-6'>
            <span className='font-exo2 text-2xl font-bold text-textPrimary-100'>
              {t('personalInfo')}
            </span>

            <div>
              <span className='font-exo2 text-lg font-normal text-textSecondary-100'>
                {`${t('patientId')}: `}
              </span>
              <span className='font-exo2 text-lg font-normal text-textPrimary-100'>
                {userId}
              </span>
            </div>
          </div>
          <div className='flex gap-6 mt-[24px] w-fit'>
            <div className='relative flex justify-center items-center h-[196px] w-[196px] '>
              <ProfileImageContainer
                imageUrl={patientProfileImageUrl}
                height={196}
                imageType='PATIENT'
                localImageUrl={localImageUrl}
                width={196}
                name={`${firstName.value} ${lastName.value}`}
              />
              {!isArchived && (
                <div className='absolute -right-4 -bottom-4'>
                  <input
                    type='file'
                    accept={'image/*'}
                    onChange={handleFileChange}
                    ref={fileInputRef}
                    className='hidden'
                  />
                  <Button
                    disabled={isArchived || isEditUserLoading}
                    rounded='rounded-full'
                    className='h-[56px] w-[56px] bg-white border border-solid border-blue-100'
                    label={
                      <Image
                        width={24}
                        height={24}
                        alt=''
                        src={profileEditIcon}
                      />
                    }
                    onClick={handleUploadClick}
                  />
                </div>
              )}
            </div>
            <SocialGraphSnippet
              snippetData={snippetData}
              isLoading={false}
              title={t('patientConnections')}
            />
          </div>
          <div className='flex xs:flex-wrap gap-6 items-center sm:mt-6 mt-[60px] z-0'>
            <FirstNameField
              disabled={isArchived || isEditUserLoading}
              field={firstName}
              onHandleChange={onHandleField}
              width={isMobile ? 'w-[40rem]' : isTablet ? 'w-[21.5rem]' : INPUT_WIDTH}
            />

            <LastNameField
              disabled={isArchived || isEditUserLoading}
              field={lastName}
              onHandleChange={onHandleField}
              width={isMobile ? 'w-[40rem]' : isTablet ? 'w-[21.5rem]' : INPUT_WIDTH}
            />
          </div>
          <div className='flex xs:flex-wrap gap-6 sm:mt-6 items-center mt-10'>
            <DobField
              disabled={isArchived || isEditUserLoading}
              field={dob}
              width={isMobile ? 'w-[40rem]' : isTablet ? 'w-[21.5rem]' : MIN_INPUT_WIDTH}
              defaultValue={dayjs(dob.value)}
              onHandleChange={(key: FormFields, value: string) => {
                onHandleField(key, value);
                onHandleField(surgeryDate.key, '');
              }}
            />

            <GenderField
              disabled={isArchived || isEditUserLoading}
              field={gender}
              width={isMobile ? 'w-[40rem]' : isTablet ? 'w-[21.5rem]' : INPUT_WIDTH}
              selectedValues={
                gender?.value
                  ? [
                      {
                        label: gender?.value
                          ? capitalizeFirstLetter(gender.value)
                          : '',
                        id: gender?.value ?? '',
                      },
                    ]
                  : undefined
              }
              onHandleChange={onHandleField}
            />
          </div>
        </div>

        <div className='flex w-full sm:w-full m:w-full mx:w-1/2 md:w-1/2 lg:w-1/2 flex-col md:p-8 lg:p-12 p-8'>
          <div className='flex w-full'>
            <span className='font-exo2 text-2xl font-bold text-textPrimary-100'>
              {t('surgeryAndContactInfo')}
            </span>
          </div>

          <div className='flex xs:flex-wrap sm:mt-6 gap-6 items-center mt-10'>
            <EmailField
              disabled={isArchived || isEditUserLoading}
              field={email}
              width={isMobile ? 'w-[40rem]' : isTablet ? 'w-[21.5rem]' : INPUT_WIDTH}
              onHandleChange={onHandleField}
            />
            <ContactNumberField
              disabled={isArchived || isEditUserLoading}
              field={contactNumber}
              width={isMobile ? 'w-[40rem]' : isTablet ? 'w-[21.5rem]' : INPUT_WIDTH}
              onHandleChange={onHandleField}
            />
          </div>
          <div className='flex xs:flex-wrap sm:mt-6 gap-6 items-center mt-10'>
            <InputField
              disabled={isArchived || isEditUserLoading}
              label={t('emergencyContactName')}
              width={isMobile ? 'w-[40rem]' : isTablet ? 'w-[21.5rem]' : INPUT_WIDTH}
              height='xs:h-16 sm:h-12'
              onChange={(val: string) =>
                onHandleField(emergencyContactName.key, val)
              }
              value={emergencyContactName.value as string}
              errorMsg={emergencyContactName.errorMessage}
            />
            <InputField
              width={isMobile ? 'w-[40rem]' : isTablet ? 'w-[21.5rem]' : INPUT_WIDTH}
              height='xs:h-16 sm:h-12'
              disabled={isArchived || isEditUserLoading}
              label={t('emergencyContactNumber')}
              onChange={(val: string) =>
                onHandleField(emergencyContactNumber.key, val)
              }
              value={emergencyContactNumber.value as string}
              errorMsg={emergencyContactNumber.errorMessage}
              type='tel'
              isPhoneField
            />
          </div>
          <div className='flex xs:flex-wrap sm:mt-6 gap-6 items-center mt-10'>
            <CustomDropdown
              disabled={isArchived || isEditUserLoading}
              label={t('surgeryType')}
              defaultValues={getSelectedSurgeryType()}
              errorMsg={surgeryType.errorMessage}
              options={getSurgeryType(t)}
              onSelectOption={(value: Option[]) => {
                onHandleField(surgeryType.key, value?.[0]?.id);
                onHandleField(surgeryLocation.key, '');
              }}
              width={isMobile ? 'w-[40rem]' : isTablet ? 'w-[21.5rem]' : INPUT_WIDTH}
              height='xs:h-16 sm:h-12'
            />
            <CustomDropdown
              label={t('surgeryLocation')}
              defaultValues={getSelectedSurgeryLocation()}
              errorMsg={surgeryLocation.errorMessage}
              options={getSurgeryLocation(t, surgeryType.value)}
              onSelectOption={(value: Option[]) => {
                onHandleField(surgeryLocation.key, value?.[0]?.id);
              }}
              disabled={!surgeryType.value || isArchived || isEditUserLoading}
              width={isMobile ? 'w-[40rem]' : isTablet ? 'w-[21.5rem]' : INPUT_WIDTH}
              height='xs:h-16 sm:h-12'
            />
          </div>
          <div className='flex xs:flex-wrap gap-6 sm:mt-6 items-center mt-10'>
            <CustomDropdown
              label={t('physician')}
              disabled={isArchived || isEditUserLoading}
              errorMsg={surgeon.errorMessage}
              options={physicians}
              defaultValues={[{ id: surgeon.id, label: surgeon.value }]}
              onSelectOption={(value: Option[]) => {
                onHandleField(surgeon.key, value?.[0]?.label, value?.[0]?.id);
              }}
              hasIcon
              hasSearch
              onLoadMoreData={() =>
                onGetPhysicians(ProviderRoleTypes.physician, true)
              }
              onSearch={(e) => onSearchPhysicians(e)}
              paginationLoading={paginationLoading}
              searchPlaceholder={t('searchSurgeon')}
              width={isMobile ? 'w-[40rem]' : isTablet ? 'w-[21.5rem]' : INPUT_WIDTH}
              height='xs:h-16 sm:h-12'
            />
            <DatePicker
              label={t('dateOfSurgery')}
              errorMsg={surgeryDate.errorMessage}
              disabled={!dob.value || isArchived || isEditUserLoading}
              minDate={dayjs(dob.value)}
              width={isMobile ? 'w-[40rem]' : isTablet ? 'w-[21.5rem]' : MIN_INPUT_WIDTH}
              height='xs:h-16 sm:h-12'
              onChangeDate={(date: string) => {
                if (dayjs(date) >= dayjs(dob.value)) {
                  onHandleField(surgeryDate.key, date);
                } else {
                  onHandleField(surgeryDate.key, '');
                }
              }}
              defaultValue={
                surgeryDate.value
                  ? dayjs(dob.value) > dayjs(surgeryDate.value)
                    ? null
                    : dayjs(surgeryDate.value)
                  : null
              }
              maxDate={dayjs().add(12, 'months')}
            />
          </div>
          <div className='flex xs:flex-wrap gap-6 sm:mt-6 items-center mt-10'>
            <CustomDropdown
              label={t('assignedPoc')}
              errorMsg={assignedPoc.errorMessage}
              options={pocs}
              defaultValues={[
                {
                  id: assignedPoc.id,
                  label: assignedPoc.value,
                },
              ]}
              disabled={isArchived || isEditUserLoading}
              onSelectOption={(value: Option[]) => {
                onHandleField(
                  assignedPoc.key,
                  value?.[0]?.label,
                  value?.[0]?.id,
                );
              }}
              hasIcon
              hasSearch
              onLoadMoreData={() =>
                onGetPhysicians(ProviderRoleTypes.poc, true)
              }
              onSearch={(e) => onSearchPhysicians(e, ProviderRoleTypes.poc)}
              paginationLoading={paginationLoading}
              searchPlaceholder={t('searchPoc')}
              width={isMobile ? 'w-[40rem]' : isTablet ? 'w-[21.5rem]' : INPUT_WIDTH}
              height='xs:h-16 sm:h-12'
            />
          </div>

          {!isArchived && !isActive && (
            <div className='flex mt-[48px]  sm:mb-[100px] mx:mb-[80px]'>
              <Button
                onClick={() => {
                  deleteModalRef.current?.onOpenModal();
                }}
                textColor='text-red-300'
                label={t('deleteProfile')}
                startIcon={
                  <Image
                    src={deleteIcon}
                    alt=''
                  />
                }
              />
            </div>
          )}
          {!isArchived && isActive && (
            <div className='w-[160px] xs:mt-[20px] sm:mt-[24px] mx:mt-[150px]  xs:mb-0 sm:mb-[20px] mx:mb-[100px] '>
              <ToggleSwitch
                label={t('moveToArchive')}
                onClick={() => {
                  if (moveToArchive) {
                    dispatch(onMoveToArchive(false));
                  } else {
                    moveToArchiveModalRef.current?.onOpenModal();
                  }
                }}
                labelColor='text-textPrimary-100'
                disabled={isArchived || isEditUserLoading}
                checked={moveToArchive}
                isReverse={false}
                isSpaceBetween={true}
              />
            </div>
          )}
          {isArchived && (
            <div className='flex mt-[48px] space-x-8 sm:mb-[100px] mx:mb-[80px]'>
              <Button
                onClick={() => {
                  deleteModalRef.current?.onOpenModal();
                }}
                label={t('deleteProfile')}
                textColor='text-red-300'
                startIcon={
                  <Image
                    src={deleteIcon}
                    alt=''
                  />
                }
              />
              <Button
                onClick={handleSave}
                loading={isEditUserLoading}
                label={t('unarchive')}
                startIcon={
                  <Image
                    src={unarchive}
                    alt=''
                  />
                }
              />
            </div>
          )}
        </div>
        <div
          className={`mx:fixed flex bottom-0 right-2  xs:w-full mx:w-full ${isArchived ? 'justify-center' : 'xs:justify-center sm:justify-end'} xs:p-2 sm:p-4 mx:p-6 lg:p-8
        border-solid border border-top-1 border-borderColor
        border-r-0 border-l-0 border-b-0 bg-white space-x-6`}
        >
          {!isArchived && (
            <>
              <Button
                variant='outlined'
                className='xs:w-[250px] sm:w-[144px]'
                label={t('cancel')}
                loading={isLoading}
                onClick={() => router.back()}
              />
              <div className='xs:w-[250px] sm:w-[144px]'>
                <GradientButton
                  label={t('save')}
                  className='w-full'
                  loading={isEditUserLoading}
                  onClick={handleSave}
                  disabled={isAnyFieldChange(state) && moveToArchive === false}
                />
              </div>
            </>
          )}
          {isArchived && (
            <Button
              onClick={() => {
                router.push(
                  `/en/clinic/${DUMMY_CLINIC_ID}/communication?patient_id=${patientDetails?.patientId}`,
                );
              }}
              variant='text'
              className='w-[196px]'
              startIcon={
                <Image
                  src={chatBlue}
                  alt=''
                />
              }
              label={t('viewChatHistory')}
            />
          )}
        </div>
      </div>
      <ConfirmationModal
        title={t('treatmentCompleted')}
        ref={moveToArchiveModalRef}
        leftContent={
          <div className='w-[269px]'>
            <span className='font-exo2 text-sm font-normal text-textPrimary-100'>
              {t('thisWillMoveToArchive')}
            </span>
          </div>
        }
        primaryButtonProps={{
          label: t('yes'),
          variant: 'contained',
          onClick: () => {
            dispatch(onMoveToArchive(true));
            moveToArchiveModalRef.current?.onCloseModal();
          },
        }}
        secondaryButtonProps={{
          label: t('no'),
          variant: 'outlined',
          onClick: () => {
            dispatch(onMoveToArchive(false));
            moveToArchiveModalRef.current?.onCloseModal();
          },
        }}
      >
        <div className='flex items-center space-x-6'>
          <span>
            <Image
              src={alertRed}
              alt=''
            />
          </span>
          <span className='font-exo2 text-xl font-medium text-textPrimary-100'>
            {t('movingToArchiveAlert')}
          </span>
        </div>
      </ConfirmationModal>
      <ConfirmationModal
        title={t('areYouSure')}
        ref={deleteModalRef}
        leftContent={
          <div className='w-[269px]'>
            <span className='font-exo2 text-sm font-normal text-textPrimary-100'>
              {t('irreversibleDeleteActionMessage')}
            </span>
          </div>
        }
        primaryButtonProps={{
          label: t('delete'),
          variant: 'contained',
          onClick: async () => {
            await dispatch(
              onDeletePatientData({
                patientId: userId,
                toastMessage: t('youJustDeletedUser'),
              }),
            );
            deleteModalRef.current?.onCloseModal();
            router.push('/en/clinic/1/teams');
          },
        }}
        secondaryButtonProps={{
          label: t('cancel'),
          variant: 'outlined',
          onClick: () => {
            deleteModalRef.current?.onCloseModal();
          },
        }}
      >
        <div className='flex items-center space-x-6'>
          <span>
            <Image
              src={alertRed}
              alt=''
            />
          </span>
          <span className='font-exo2 text-xl font-medium text-textPrimary-100'>
            {t('deleteProfileAlert')}
          </span>
        </div>
      </ConfirmationModal>
      <ToastMessage
        snackbarProps={{
          open: archivedSuccess,
          anchorOrigin: { horizontal: 'right', vertical: 'top' },
          onClose: handleArchiveToastClose,
        }}
        message={
          <>
            {t('movedToArchives')}
            <span
              className={`ml-4 font-exo2 text-base font-medium
               text-blue-100 cursor-pointer`}
              onClick={handleGoToArchive}
            >
              {t('goToArchives')}
            </span>
          </>
        }
        onCloseClick={handleArchiveToastClose}
        showCloseButton
        startIconProps={{ icon: infoIcon }}
      />
    </>
  );
};
