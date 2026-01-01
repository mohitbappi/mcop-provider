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
  PatientData,
  getAssignedUsers,
  getErrorMessage,
  getPatients,
  getPractice,
  getProviderDetails,
  getProviders,
  isPhysicianFormChange,
  onDeleteProfile,
  onEditPhysician,
  snippetPhysicianData,
  uploadFileOnS3,
} from '@/utils/editUserUtils';
import { SocialGraphSnippet } from '@/components/socialGraphSnippet';
import { InputField } from '@/components/inputField';
import { useForm } from 'react-hook-form';
import {
  editPhysicianSchema,
  EditPhysicianSchemaFormDataType,
} from '@/components/onboarding/validationSchema/schema';
import { zodResolver } from '@hookform/resolvers/zod';
import { CustomDropdown } from '@/components/customDropdown';
import { getGenders } from '@/utils/addUserUtils';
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
import { capitalizeFirstLetter, getProviderRoles } from '@/utils/helpers';
import { INPUT_WIDTH } from '@/utils/constants';
import { MIN_INPUT_WIDTH } from '@/utils/constants';
import { useIsMobile, useIsTablet } from '@/lib/appHooks/useIsMobile';

interface EditPocFormProps {
  userId: string;
  changedRole?: boolean | string;
}

export interface PhysicianDetails {
  dob: string;
  bio: string;
  email: string;
  firstName: string;
  gender: string;
  lastName: string;
  isSubstitute: boolean;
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

export const EditPhysicianForm = (props: EditPocFormProps) => {
  const { userId, changedRole } = props || {};
  const t = useTranslations();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [localImageUrl, setLocalImageUrl] = useState('');
  const [profileImageUrl, setProfileImageUrl] = useState('');
  const [profileFile, setProfileFile] = useState<File | null>(null);
  const [physicianDetails, setPhysicianDetails] =
    useState<PhysicianDetails | null>(null);
  const [loading, setLoading] = useState(true);
  const [patientOffset, setPatientOffset] = useState(0);
  const [patientSearch, setPatientSearch] = useState('');
  const [patientsList, setPatientsList] = useState<PatientData[]>([]);
  const [patientTotalCount, setPatientTotalCount] = useState(0);
  const [patientLoading, setPatientLoading] = useState(false);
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
  } = useForm<EditPhysicianSchemaFormDataType>({
    resolver: zodResolver(editPhysicianSchema),
    defaultValues: {
      assignedPatients: [],
    },
  });

  useEffect(() => {
    onFetchProviderDetails();
    onFetchAssignedUsers();
  }, []);

  useEffect(() => {
    setValue(
      'assignedPatients',
      assignedPatients.map((ele) => ({
        id: ele.patientId,
        label: `${ele.firstName} ${ele.lastName}`,
        icon: ele.profileImage,
        surgeryType: ele.surgeryType,
        phoneNumber: ele.phoneNumber,
      })),
      {
        shouldValidate: true,
      },
    );
    setValue(
      'assignSubordinates',
      assignedProviders.map((ele) => ({
        id: ele.providerId,
        label: `${ele.firstName} ${ele.lastName}`,
      })),
      {
        shouldValidate: true,
      },
    );
  }, [assignedPatients, assignedProviders]);

  useEffect(() => {
    if (patientTotalCount >= patientsList.length) {
      onFetchPatients();
    }
  }, [patientOffset, patientSearch]);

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

  const onFetchPatients = async () => {
    setPatientLoading(true);
    const { data, totalCount } = await getPatients(
      patientOffset * 10,
      patientSearch,
    );

    setPatientsList(patientOffset === 0 ? data : [...patientsList, ...data]);
    setPatientTotalCount(totalCount);
    setPatientLoading(false);
  };

  // Fetching providers using different roles.
  const onFetchPhysicians = async () => {
    setPhysiciansLoading(true);
    const { data, totalCount } = await getProviders(
      physicianOffset * 10,
      physicianSearch,
      getProviderRoles(ProviderRoleTypes.physician),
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

  const onSubmit = async (credentials: EditPhysicianSchemaFormDataType) => {
    if (credentials) {
      const {
        primaryContactNumber,
        secondaryContactNumber,
        assignSubordinates,
        primaryEmail,
        secondaryEmail,
      } = credentials || {};

      setUpdateLoading(true);
      try {
        const role =
          changedRole == ProviderRoleTypes.admin.toString()
            ? ProviderRoleTypes.admin
            : ProviderRoleTypes.physician;
        const res = await onEditPhysician(
          {
            ...credentials,
            profileImage: profileImageUrl,
            primaryEmail: primaryEmail.toLowerCase(),
            secondaryEmail: secondaryEmail.toLowerCase(),
            providerId: userId,
            role: role,
            primaryPhone: primaryContactNumber,
            secondaryPhone: secondaryContactNumber,
            subordinates: assignSubordinates,
          },
          false,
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
          onFetchPatients();
          onFetchPhysicians();
          onFetchAssignedUsers();
        } else {
          getErrorMessage(res.errorCode, setError);
        }
      } finally {
        setUpdateLoading(false);
        if (changedRole) {
          router.back();
        }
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
            <div className='flex w-full sm:w-full mx:w-1/2 md:w-1/2 lg:w-1/2 flex-col md:p-6 lg:p-12 p-8 sm:p-6 xs:border-none sm:border-none xs:p-8 md:border-solid border-r-[1px] border-l-0 border-t-0 border-b-0 border-borderColor'>
              <span className='font-exo2 text-2xl font-semibold text-textPrimary-100 '>
                {t('personalInfo')}
              </span>
              <div className='flex gap-6 mt-[24px] '>
                <div className='relative flex justify-center items-center h-[196px] w-[196px]'>
                  <div className='relative'>
                    <ProfileImageContainer
                      imageUrl={profileImageUrl}
                      height={196}
                      imageType='PROVIDER'
                      localImageUrl={localImageUrl}
                      width={196}
                      name={`${firstName} ${lastName}`}
                    />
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
                <div className='z-0'>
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
              </div>
              <div className='flex gap-6 xs:flex-wrap items-center mt-[60px] sm:mt-[24px] z-0'>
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
              <div className='flex xs:flex-wrap gap-6 items-center  sm:mt-6 mx:mt-6 mt-12'>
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
                        : INPUT_WIDTH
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
              <div className='flex xs:flex-wrap sm:mt-6 mx:mt-6 mt-20 xs:mb-0 sm:mb-0  md:mb-40  min-h-[100px] '>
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
            <div className='flex w-full sm:w-full mx:w-1/2 flex-col sm:p-6 md:p-8 mx:p-6 mx:mb-20 lg:p-12 p-8'>
              <span className='font-exo2 text-2xl font-semibold text-textPrimary-100'>
                {t('professionalInfo')}
              </span>
              <div className='flex xs:flex-wrap gap-6 items-center  sm:mt-6 mx:mt-6 mt-12'>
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
              <div className='flex xs:flex-wrap gap-6 items-center  sm:mt-6 mx:mt-6 mt-10'>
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
              <div className='flex gap-6 xs:flex-wrap items-center  sm:mt-6 mx:mt-6 mt-10'>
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

                <CustomDropdown
                  label={t('assignSubordinates')}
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
                    setValue('assignSubordinates', value, {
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
                  onLoadMoreData={() => setPhysicianOffset((prev) => prev + 1)}
                  paginationLoading={physiciansLoading}
                  errorMsg={t(errors.assignSubordinates?.message)}
                  placeholderColor='text-textPrimary-100/50'
                  searchPlaceholder={t('searchSubordinates')}
                />
              </div>

              <div className='flex gap-6 xs:flex-wrap items-center  sm:mt-6 mx:mt-6 mt-10 z-10'>
                <CustomDropdown
                  label={t('assignPatients')}
                  defaultValues={assignedPatients.map((ele) => ({
                    id: ele.patientId,
                    label: `${ele.firstName} ${ele.lastName}`,
                  }))}
                  onSearch={(val: string) => {
                    setPatientOffset(0);
                    setPatientSearch(val);
                  }}
                  options={patientsList}
                  onSelectOption={(value: Option[]) => {
                    setValue('assignedPatients', value, {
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
                  onLoadMoreData={() => setPatientOffset((prev) => prev + 1)}
                  paginationLoading={patientLoading}
                  errorMsg={t(errors.assignedPatients?.message)}
                  placeholderColor='text-textPrimary-100/50'
                  searchPlaceholder={t('searchPatients')}
                />
              </div>

              {assignedPatients.length > 0 && (
                <div className='mt-1 xs:mb-20'>
                  <UserProfilesComponent
                    userProfileList={(getValues().assignedPatients ?? []).map(
                      (ele: {
                        icon: any;
                        label: any;
                        phoneNumber: any;
                        surgeryType: any;
                      }) => ({
                        imageUrl: ele.icon,
                        name: ele.label,
                        assignedTo: `${firstName} ${lastName}`,
                        contact: ele.phoneNumber,
                        surgeryType: ele.surgeryType,
                      }),
                    )}
                    imageType='PATIENT'
                  />
                </div>
              )}

              {changedRole ? (
                <></>
              ) : (
                <div
                  className={`flex items-center mt-20  xs:mt-6 sm:mt-6  cursor-pointer w-fit`}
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
            className={`mx:fixed flex bottom-0 sm:right-2  xs:w-full mx:w-full  z-10 xs:justify-center  sm:justify-end p-6 mx:p-2  lg:p-8 border-solid border border-t-1 border-borderColor border-r-0 border-l-0 border-b-0 bg-white space-x-6 `}
          >
            <Button
              variant='outlined'
              className='xs:w-[250px] sm:w-[144px]'
              label={t('cancel')}
              disabled={updateLoading}
              onClick={() => router.back()}
            />
            <div className='xs:w-[250px] sm:w-[144px]'>
              <GradientButton
                label={changedRole ? t('update') : t('save')}
                className='w-full'
                type='submit'
                loading={updateLoading}
                disabled={
                  changedRole
                    ? false
                    : isPhysicianFormChange(
                        physicianDetails,
                        getValues(),
                        profileImageUrl,
                        assignedProviders,
                        assignedPatients,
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
