import { ProfileImageContainer } from '@/components/profileImageContainer';
import { useTranslations } from 'next-intl';
import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import {
  deleteIcon,
  profileEditIcon,
} from '../../../../../public/assets/images';
import { Button, GradientButton } from '@/components/button';
import {
  AssignedPatients,
  AssignedProviders,
  getAssignedUsers,
  getErrorMessage,
  getPractice,
  getProviderDetails,
  getProviders,
  isSubstituteFormChange,
  onDeleteProfile,
  onEditPhysician,
  snippetPhysicianData,
  uploadFileOnS3,
} from '@/utils/editUserUtils';
import { SocialGraphSnippet } from '@/components/socialGraphSnippet';
import { InputField } from '@/components/inputField';
import { useForm } from 'react-hook-form';
import {
  editSubstituteSchema,
  EditSubstituteSchemaFormDataType,
} from '@/components/onboarding/validationSchema/schema';
import { zodResolver } from '@hookform/resolvers/zod';
import { CustomDropdown } from '@/components/customDropdown';
import { getGenders, getShiftDays } from '@/utils/addUserUtils';
import { Option } from '@/lib/models/customDropdown';
import { DatePicker } from '@/components/datePicker';
import dayjs from 'dayjs';
import { EditPocFormSkeleton } from './editPocFormSkeleton';
import { UserProfilesComponent } from '../userProfilesComponent';
import { ProviderRoleTypes, ToastType } from '@/utils/enums';
import { useDispatch } from 'react-redux';
import { setToastConfig } from '@/lib/redux/globalSlice/globalSlice';
import { useRouter } from 'next/navigation';
import { DeletePocModal } from '../deletePocModal';
import { ModalRefProps } from '@/lib/models/modalComponent';
import {
  capitalizeFirstLetter,
  getDaysOfShiftInString,
  getProviderRoles,
  useTimezoneOnEpoch,
} from '@/utils/helpers';
import { TimePicker } from '@/components/timePicker';
import { TIME_FORMAT } from '@/utils/constants';
import { INPUT_WIDTH } from '@/utils/constants';
import { MIN_INPUT_WIDTH } from '@/utils/constants';
import { useIsMobile, useIsTablet } from '@/lib/appHooks/useIsMobile';

interface EditSubstituteFormProps {
  userId: string;
  changedRole?: boolean | string;
}

export interface PhysicianDetails {
  dob: string;
  bio: string;
  email: string;
  firstName: string;
  gender: string;
  isSubstitute: boolean;
  lastName: string;
  patientAssigned: number;
  phoneNumber: string;
  practice: string;
  profileImage: string;
  providerAssigned: number;
  providerId: string;
  secondaryPhone: string;
  secondaryEmail: string;
  schedule: Schedule;
}

export interface Schedule {
  startTime: string;
  endTime: string;
  daysOfWeek: number[];
}

export const EditSubstituteForm = (props: EditSubstituteFormProps) => {
  const { userId, changedRole } = props || {};
  const t = useTranslations();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [localImageUrl, setLocalImageUrl] = useState('');
  const [profileImageUrl, setProfileImageUrl] = useState('');
  const [profileFile, setProfileFile] = useState<File | null>(null);
  const [physicianDetails, setPhysicianDetails] =
    useState<PhysicianDetails | null>(null);
  const [loading, setLoading] = useState(true);
  const [physicianOffset, setPhysicianOffset] = useState(0);
  const [physicianSearch, setPhysicianSearch] = useState('');
  const [physiciansList, setPhysiciansList] = useState<Option[]>([]);
  const [physiciansTotalCount, setPhysiciansTotalCount] = useState(0);
  const [physiciansLoading, setPhysiciansLoading] = useState(false);
  const [updateLoading, setUpdateLoading] = useState(false);
  const { isMobile } = useIsMobile();
  const { isTablet } = useIsTablet();
  const [assignedPatients, setAssignedPatients] = useState<AssignedPatients[]>(
    [],
  );
  const [assignedProviders, setAssignedProviders] = useState<
    AssignedProviders[]
  >([]);
  const deleteModalRef = useRef<ModalRefProps>(null);
  const dispatch = useDispatch();
  const router = useRouter();
  const { firstName, lastName } = physicianDetails || {};
  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
    getValues,
    setValue,
    setError,
  } = useForm<EditSubstituteSchemaFormDataType>({
    resolver: zodResolver(editSubstituteSchema),
  });

  useEffect(() => {
    onFetchProviderDetails();
    onFetchAssignedUsers();
  }, []);

  useEffect(() => {
    setValue(
      'substitutingFor',
      assignedProviders.map((ele) => ({
        id: ele.providerId,
        label: `${ele.firstName} ${ele.lastName}`,
      })),
      {
        shouldValidate: true,
      },
    );
  }, [assignedProviders]);

  useEffect(() => {
    if (physiciansTotalCount >= physiciansList.length) {
      onFetchPhysicians();
    }
  }, [physicianOffset, physicianSearch]);

  const onFetchAssignedUsers = async () => {
    const { patients = [], providers = [] } =
      (await getAssignedUsers(userId)) || {};

    setAssignedPatients(patients);
    setAssignedProviders(providers);
  };

  // Fetching providers using different roles.
  const onFetchPhysicians = async () => {
    setPhysiciansLoading(true);
    const { data, totalCount } = await getProviders(
      physicianOffset * 10,
      physicianSearch,
      getProviderRoles(ProviderRoleTypes.substitute),
    );

    setPhysiciansList(
      physicianOffset === 0 ? data : [...physiciansList, ...data],
    );
    setPhysiciansTotalCount(totalCount);
    setPhysiciansLoading(false);
  };

  const onFetchProviderDetails = async () => {
    setLoading(true);
    const data = await getProviderDetails(userId);
    setPhysicianDetails(data);
    setLoading(false);

    const {
      firstName,
      lastName,
      gender,
      dob,
      phoneNumber = '',
      email = '',
      secondaryEmail = '',
      secondaryPhone = '',
      bio,
      practice,
      schedule,
      profileImage,
    } = (data || {}) as PhysicianDetails;
    setValue('firstName', firstName, { shouldValidate: true });
    setValue('lastName', lastName, { shouldValidate: true });
    setValue('gender', gender, { shouldValidate: true });
    setValue('dob', dob, { shouldValidate: true });
    setValue('bio', bio, { shouldValidate: true });
    setValue('primaryContactNumber', phoneNumber?.replace('+1', ''), {
      shouldValidate: true,
    });
    setValue('primaryEmail', email, { shouldValidate: true });
    setValue('secondaryContactNumber', secondaryPhone?.replace('+1', ''), {
      shouldValidate: true,
    });
    setValue('secondaryEmail', secondaryEmail, { shouldValidate: true });
    setValue('practice', practice, { shouldValidate: true });
    setProfileImageUrl(profileImage);
    setValue(
      'startTime',
      schedule?.startTime
        ? useTimezoneOnEpoch(parseInt(schedule?.startTime ?? '')).format(
            TIME_FORMAT,
          )
        : '',
      { shouldValidate: true },
    );
    setValue(
      'endTime',
      schedule?.endTime
        ? useTimezoneOnEpoch(parseInt(schedule?.endTime ?? '')).format(
            TIME_FORMAT,
          )
        : '',
      { shouldValidate: true },
    );
    setValue(
      'shiftDays',
      (schedule?.daysOfWeek ?? [])?.map((e) => ({
        id: getDaysOfShiftInString(e),
        label: getDaysOfShiftInString(e),
      })),
      { shouldValidate: true },
    );
  };

  const handleUploadClick = (val: any) => {
    setTimeout(() => {
      fileInputRef.current?.click();
    }, 300);
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    const timestamp = Date.now();

    if (file) {
      setProfileFile(file);
      setLocalImageUrl(URL.createObjectURL(file));
      const path = `public/providers/${userId}/${timestamp}.jpg`;
      setProfileImageUrl(path);
    }
  };

  const onSubmit = async (credentials: EditSubstituteSchemaFormDataType) => {
    if (credentials) {
      const {
        primaryContactNumber,
        secondaryContactNumber,
        primaryEmail,
        secondaryEmail,
      } = credentials || {};

      setUpdateLoading(true);
      try {
        const res = await onEditPhysician(
          {
            ...credentials,
            profileImage: profileImageUrl,
            providerId: userId,
            role: ProviderRoleTypes.substitute,
            primaryPhone: primaryContactNumber,
            secondaryPhone: secondaryContactNumber,
            primaryEmail: primaryEmail.toLowerCase(),
            secondaryEmail: secondaryEmail.toLowerCase(),
          },
          true,
        );

        if (profileFile) {
          uploadFileOnS3(profileImageUrl, profileFile);
        }

        if (res.success) {
          dispatch(
            setToastConfig({
              message: t('profileUpdatedSuccessfully'),
              show: true,
              toastType: ToastType.success,
            }),
          );
          onFetchProviderDetails();
          onFetchPhysicians();
          onFetchAssignedUsers();
        } else {
          getErrorMessage(res.errorCode, setError);
        }
      } finally {
        setUpdateLoading(false);
      }
    }
  };

  const deleteProfile = async () => {
    deleteModalRef.current?.onCloseModal();
    setLoading(true);

    try {
      const res = await onDeleteProfile(userId);
      if (res) {
        setToastConfig({
          message: t('profileDeletedSuccessfully'),
          show: true,
          toastType: ToastType.success,
        });

        router.push('/en/clinic/1/teams');
      }
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <EditPocFormSkeleton />;
  }

  return (
    <>
      <div>
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className='md:flex justify-between xs:w-full'>
            <div className='flex xs:w-full sm:w-full  mx:w-1/2 md:w-1/2 lg:w-1/2 flex-col md:p-8 lg:p-12 p-8 xs:border-none sm:border-none xs:p-8 md:border-solid border-r-[1px] border-l-0 border-t-0 border-b-0 border-borderColor'>
              <span className='font-exo2 text-2xl font-semibold text-textPrimary-100'>
                {t('personalInfo')}
              </span>
              <div className='flex  mt-[24px] '>
                <div className='relative flex justify-center items-center h-[196px] w-[196px] mr-16'>
                  <div className='relative'>
                    <ProfileImageContainer
                      imageUrl={profileImageUrl}
                      height={196}
                      imageType='PROVIDER'
                      localImageUrl={localImageUrl}
                      width={196}
                      name={`${firstName} ${lastName}`}
                    />
                    <div className='absolute right-2 top-2 bg-header w-8 h-6 rounded-[4px] flex items-center justify-center border-solid border-textPrimary-100 border-[1px]'>
                      <span className='font-exo2 text-sm font-medium text-textPrimary-100'>
                        {t('sub')}
                      </span>
                    </div>
                  </div>
                  <div className='absolute -right-4 -bottom-4'>
                    <input
                      type='file'
                      accept={'image/*'}
                      onChange={handleFileChange}
                      ref={fileInputRef}
                      className='hidden'
                    />
                    <Button
                      disabled={false}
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
                </div>
                <SocialGraphSnippet
                  snippetData={snippetPhysicianData(
                    assignedProviders,
                    assignedPatients,
                    `${firstName} ${lastName}`,
                    profileImageUrl,
                  )}
                  isLoading={false}
                  title={t('practiceConnections')}
                />
              </div>
              <div className='flex xs:flex-wrap gap-6 items-center sm:mt-6 mt-[60px] z-0'>
                <InputField
                  label={t('firstName')}
                  onChange={(val: string) => {}}
                  value={watch('firstName')}
                  maxLength={40}
                  register={register}
                  errorMsg={t(errors.firstName?.message)}
                  name='firstName'
                  width={
                    isMobile
                      ? 'w-[40rem]'
                      : isTablet
                        ? 'w-[21.5rem]'
                        : INPUT_WIDTH
                  }
                  height='xs:h-16 sm:h-12'
                />

                <InputField
                  label={t('lastName')}
                  onChange={(val: string) => {}}
                  value={watch('lastName')}
                  maxLength={40}
                  register={register}
                  errorMsg={t(errors.lastName?.message)}
                  name='lastName'
                  width={
                    isMobile
                      ? 'w-[40rem]'
                      : isTablet
                        ? 'w-[21.5rem]'
                        : INPUT_WIDTH
                  }
                  height='xs:h-16 sm:h-12'
                />
              </div>
              <div className='flex xs:flex-wrap sm:mt-6 gap-6 items-center mt-12'>
                <CustomDropdown
                  label={t('gender')}
                  defaultValues={[
                    { id: getValues().gender, label: getValues().gender },
                  ]}
                  options={getGenders(t)}
                  onSelectOption={(value: Option[]) =>
                    setValue('gender', value[0].id, { shouldValidate: true })
                  }
                  width={
                    isMobile
                      ? 'w-[40rem]'
                      : isTablet
                        ? 'w-[21.5rem]'
                        : MIN_INPUT_WIDTH
                  }
                  height='xs:h-16 sm:h-12'
                  errorMsg={t(errors.gender?.message)}
                  placeholderColor='text-textPrimary-100/50'
                />

                <DatePicker
                  label={t('dateOfBirth')}
                  defaultValue={dayjs(getValues().dob)}
                  errorMsg={t(errors.dob?.message)}
                  onChangeDate={(date: string) =>
                    setValue('dob', date, { shouldValidate: true })
                  }
                  width={
                    isMobile
                      ? 'w-[40rem]'
                      : isTablet
                        ? 'w-[21.5rem]'
                        : INPUT_WIDTH
                  }
                  height='xs:h-16 sm:h-12'
                />
              </div>
              <div className='flex mt-20 xs:mb-0  sm:mt-6 sm:mb:6 m:mb-10 mb-20  min-h-[100px]'>
                <InputField
                  label={t('writeABio')}
                  onChange={(val: string) => {}}
                  value={watch('bio')}
                  multiline
                  name='bio'
                  width='mx:w-[600px] xs:w-[635px] sm:w-[708px]'
                  register={register}
                  maxLength={500}
                  errorMsg={t(errors.bio?.message)}
                  size='medium'
                />
              </div>
            </div>
            <div className='flex w-full sm:w-full m:w-full sm:mb-20 mx:w-1/2 md:w-1/2 lg:w-1/2 flex-col md:p-8 lg:p-12 p-8 relative'>
              <span className='font-exo2 text-2xl font-semibold text-textPrimary-100'>
                {t('professionalInfo')}
              </span>
              <div className='flex xs:flex-wrap gap-6 sm:mt-6 items-center mt-12'>
                <InputField
                  label={t('primaryContactNumber')}
                  onChange={(val: string) => {}}
                  value={watch('primaryContactNumber')}
                  register={register}
                  errorMsg={t(errors.primaryContactNumber?.message)}
                  name='primaryContactNumber'
                  width={
                    isMobile
                      ? 'w-[40rem]'
                      : isTablet
                        ? 'w-[21.5rem]'
                        : INPUT_WIDTH
                  }
                  height='xs:h-16 sm:h-12'
                  type='tel'
                  isPhoneField
                />

                <InputField
                  label={t('primaryEmail')}
                  onChange={(val: string) => {}}
                  value={watch('primaryEmail')}
                  register={register}
                  errorMsg={t(errors.primaryEmail?.message)}
                  name='primaryEmail'
                  width={
                    isMobile
                      ? 'w-[40rem]'
                      : isTablet
                        ? 'w-[21.5rem]'
                        : INPUT_WIDTH
                  }
                  height='xs:h-16 sm:h-12'
                  type='email'
                />
              </div>
              <div className='flex xs:flex-wrap gap-6 sm:mt-6 items-center mt-12'>
                <InputField
                  label={t('secondaryContactNumber')}
                  onChange={(val: string) => {}}
                  value={watch('secondaryContactNumber')}
                  register={register}
                  errorMsg={t(errors.secondaryContactNumber?.message)}
                  name='secondaryContactNumber'
                  width={
                    isMobile
                      ? 'w-[40rem]'
                      : isTablet
                        ? 'w-[21.5rem]'
                        : INPUT_WIDTH
                  }
                  height='xs:h-16 sm:h-12'
                  type='tel'
                  isPhoneField
                />

                <InputField
                  label={t('secondaryEmail')}
                  onChange={(val: string) => {}}
                  value={watch('secondaryEmail')}
                  register={register}
                  errorMsg={t(errors.secondaryEmail?.message)}
                  name='secondaryEmail'
                  width={
                    isMobile
                      ? 'w-[40rem]'
                      : isTablet
                        ? 'w-[21.5rem]'
                        : INPUT_WIDTH
                  }
                  height='xs:h-16 sm:h-12'
                  type='email'
                />
              </div>
              <div className='flex xs:flex-wrap gap-6 sm:mt-6 items-center mt-12'>
                <CustomDropdown
                  label={t('practice')}
                  defaultValues={[
                    {
                      id: getValues().practice,
                      label: capitalizeFirstLetter(getValues().practice),
                    },
                  ]}
                  options={getPractice(t)}
                  onSelectOption={(value: Option[]) => {
                    setValue('practice', value[0]?.id, {
                      shouldValidate: true,
                    });
                  }}
                  width={
                    isMobile
                      ? 'w-[40rem]'
                      : isTablet
                        ? 'w-[21.5rem]'
                        : MIN_INPUT_WIDTH
                  }
                  height='xs:h-16 sm:h-12'
                  errorMsg={t(errors.practice?.message)}
                  placeholderColor='text-textPrimary-100/50'
                />
              </div>
              {assignedPatients.length > 0 && (
                <UserProfilesComponent
                  userProfileList={(assignedPatients ?? []).map((ele) => ({
                    imageUrl: ele.profileImage,
                    name: `${ele.firstName} ${ele.lastName}`,
                    assignedTo: `${firstName} ${lastName}`,
                    contact: ele.phoneNumber,
                    surgeryType: ele.surgeryType,
                  }))}
                  imageType='PATIENT'
                />
              )}
              <>
                <div className='flex gap-6 items-center sm:mt-6 mt-12'>
                  <div className='w-full bg-borderColor h-[1px]' />
                  <span className='font-normal text-base text-textSecondary-100 mx-[47px] min-w-[90px]'>
                    {t('onCallTime')}
                  </span>
                  <div className='w-full bg-borderColor h-[1px]' />
                </div>
                <div className='flex xs:flex-wrap gap-6 sm:mt-6 items-center mt-7'>
                  <CustomDropdown
                    label={t('daysOfShift')}
                    options={getShiftDays(t)}
                    defaultValues={getValues().shiftDays}
                    onSelectOption={(value: Option[]) => {
                      setValue('shiftDays', value, {
                        shouldValidate: true,
                      });
                    }}
                    width={
                      isMobile
                        ? 'w-[40rem]'
                        : isTablet
                          ? 'w-[21.5rem]'
                          : INPUT_WIDTH
                    }
                    height='xs:h-16 sm:h-12'
                    multiselect
                    showCount
                    errorMsg={t(errors.shiftDays?.message)}
                    placeholderColor='text-textPrimary-100/50'
                  />

                  <CustomDropdown
                    label={t('substitutingFor')}
                    defaultValues={assignedProviders.map((ele) => ({
                      id: ele.providerId,
                      label: `${ele.firstName} ${ele.lastName}`,
                    }))}
                    onSearch={(val: string) => {
                      setPhysicianOffset(0);
                      setPhysicianSearch(val);
                    }}
                    options={physiciansList}
                    onSelectOption={(value: Option[]) => {
                      setValue('substitutingFor', value, {
                        shouldValidate: true,
                      });
                    }}
                    width={
                      isMobile
                        ? 'w-[40rem]'
                        : isTablet
                          ? 'w-[21.5rem]'
                          : MIN_INPUT_WIDTH
                    }
                    height='xs:h-16 sm:h-12'
                    showCount
                    multiselect
                    hasIcon
                    hasSearch
                    onLoadMoreData={() =>
                      setPhysicianOffset((prev) => prev + 1)
                    }
                    paginationLoading={physiciansLoading}
                    errorMsg={t(errors.substitutingFor?.message)}
                    placeholderColor='text-textPrimary-100/50'
                    searchPlaceholder={t('searchPhysician')}
                  />
                </div>
                <div className='flex xs:flex-wrap gap-6 sm:mt-6 items-center mt-12'>
                  <TimePicker
                    label={t('shiftStartTime')}
                    errorMsg={t(errors.startTime?.message)}
                    onChangeTime={(time: string) =>
                      setValue('startTime', time, { shouldValidate: true })
                    }
                    width={
                      isMobile
                        ? 'w-[40rem]'
                        : isTablet
                          ? 'w-[21.5rem]'
                          : INPUT_WIDTH
                    }
                    defaultValue={useTimezoneOnEpoch(
                      parseInt(physicianDetails?.schedule?.startTime ?? ''),
                    )}
                  />

                  <TimePicker
                    label={t('shiftEndTime')}
                    errorMsg={t(errors.endTime?.message)}
                    onChangeTime={(time: string) =>
                      setValue('endTime', time, { shouldValidate: true })
                    }
                    width={
                      isMobile
                        ? 'w-[40rem]'
                        : isTablet
                          ? 'w-[21.5rem]'
                          : INPUT_WIDTH
                    }
                    defaultValue={useTimezoneOnEpoch(
                      parseInt(physicianDetails?.schedule?.endTime ?? ''),
                    )}
                  />
                </div>
              </>
              {changedRole ? (
                <></>
              ) : (
                <div
                  className={`flex items-center cursor-pointer w-fit absolute  top-[602px] `}
                  onClick={() => deleteModalRef.current?.onOpenModal()}
                >
                  <Image
                    src={deleteIcon}
                    alt='deleteIcon'
                  />
                  <span className='font-exo2 ml-1.5 font-normal text-base text-red-500'>
                    {t('deleteProfile')}
                  </span>
                </div>
              )}
            </div>
          </div>
          <div
            className={`mx:fixed flex bottom-0 sm:right-2  xs:w-full mx:w-full  z-10 xs:justify-center  sm:justify-end p-6 mx:p-2  lg:p-8 border-solid border border-t-1 border-borderColor border-r-0 border-l-0 border-b-0 bg-white space-x-6`}
          >
            <Button
              variant='outlined'
              className='w-[144px]'
              label={t('cancel')}
              disabled={updateLoading}
              onClick={() => router.back()}
            />
            <div className='w-[144px]'>
              <GradientButton
                label={changedRole ? t('update') : t('save')}
                className='w-full'
                type='submit'
                loading={updateLoading}
                disabled={
                  changedRole
                    ? false
                    : isSubstituteFormChange(
                        physicianDetails,
                        getValues(),
                        profileImageUrl,
                        assignedProviders,
                      )
                }
                onClick={() => {}}
              />
            </div>
          </div>
        </form>
      </div>
      <DeletePocModal
        ref={deleteModalRef}
        onDelete={deleteProfile}
      />
    </>
  );
};
