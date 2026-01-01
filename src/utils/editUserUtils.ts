import { client, providerClient } from '@/lib/api/apolloConfig';
import { FormFields, ProviderRoleTypes } from '@/utils/enums';
import {
  arraysEqual,
  convertDateStringToEpochSec,
  convertTimeStringToEpochSec,
  fetchS3Image,
  getDateFormattedFromString,
  getDaysOfShiftInInt,
  getDaysOfShiftInString,
  getFirstLettersOfEachWord,
  useTimezoneOnEpoch,
} from '@/utils/helpers';
import {
  checkIsValid,
  validateDropdownText,
  validateEmailText,
  validateEmergencyNameText,
  validateMobileText,
  validateNameText,
} from '@/utils/validatorUtils';
import { EditUserStateModel } from '@/lib/models/editUserStateModel';
import {
  deleteProviderMutation,
  editProviderMutation,
  getAllPatientsQuery,
  getAllPhysiciansQuery,
  getAssignedUsersQuery,
  getProviderDetailsQuery,
} from '@/lib/api/graphqlQueries/editUserGql';
import { SnippetItemModel } from '@/lib/models/socialGraphSnippet';
import { Option } from '@/lib/models/customDropdown';
import {
  EditPhysicianSchemaFormDataType,
  EditPocSchemaFormDataType,
  EditSubstituteSchemaFormDataType,
} from '@/components/onboarding/validationSchema/schema';
import { PocDetails } from '@/components/teams/editProfile/editUserForms/editPocForm';
import { PhysicianDetails } from '@/components/teams/editProfile/editUserForms/editPhysicianForm';
import { TIME_FORMAT } from './constants';
import { Amplify } from 'aws-amplify';
import { AWS_CONFIG } from '@/aws-config';
import { uploadData } from 'aws-amplify/storage';

interface EditProviderPayload {
  providerId: string;
  role: ProviderRoleTypes;
  profileImage: string;
  firstName: string;
  lastName: string;
  dob: string;
  gender: string;
  primaryEmail: string;
  primaryPhone: string;
  secondaryEmail: string;
  secondaryPhone: string;
  assignedPatients?: Option[];
  pocAssignedUnder?: Option[];
}

interface EditPhysicianPayload {
  providerId: string;
  role: ProviderRoleTypes;
  profileImage: string;
  firstName: string;
  lastName: string;
  dob: string;
  gender: string;
  bio: string;
  primaryEmail: string;
  primaryPhone: string;
  secondaryEmail: string;
  secondaryPhone: string;
  assignedPatients?: Option[];
  subordinates?: Option[];
  practice: string;
  substitutingFor?: Option[];
  shiftDays?: Option[];
  startTime?: string;
  endTime?: string;
}

export interface AssignedUsers {
  patients: AssignedPatients[];
  providers: AssignedProviders[];
}

export interface AssignedPatients {
  patientId: string;
  firstName: string;
  middleName: string;
  lastName: string;
  profileImage: string;
  phoneNumber: string;
  surgeryType: string;
}

export interface AssignedProviders {
  providerId: string;
  firstName: string;
  lastName: string;
  profileImage: string;
}

export interface PatientData {
  label: string;
  id: string;
  icon?: string;
  phoneNumber?: string;
  surgeryType?: string;
}

export const getFieldsToValidate = (
  userRole: ProviderRoleTypes,
  performValidationOnFields: FormFields[],
) => {
  let performValidationOnCommonFields: FormFields[] = [
    FormFields.firstName,
    FormFields.lastName,
    FormFields.gender,
    FormFields.dob,
    FormFields.email,
    FormFields.contactNumber,
  ];
  switch (userRole) {
    case ProviderRoleTypes.patient:
      performValidationOnFields = [
        ...performValidationOnCommonFields,
        FormFields.emergencyContactName,
        FormFields.emergencyContactNumber,
        FormFields.surgeryType,
        FormFields.surgeryLocation,
        FormFields.surgeon,
        FormFields.surgeryDate,
        FormFields.assignedPoc,
      ];

      return performValidationOnFields;
    case ProviderRoleTypes.poc:
      performValidationOnFields = [
        ...performValidationOnCommonFields,
        FormFields.assignPatients,
        FormFields.pocAssignedUnder,
      ];

      return performValidationOnFields;
    case ProviderRoleTypes.physician:
    case ProviderRoleTypes.admin:
      performValidationOnFields = [
        ...performValidationOnCommonFields,
        FormFields.assignPatients,
        FormFields.practice,
        FormFields.assignSubordinates,
      ];

      return performValidationOnFields;
    case ProviderRoleTypes.substitute:
      performValidationOnFields = [
        ...performValidationOnCommonFields,
        FormFields.practice,
        FormFields.shiftDays,
        FormFields.shiftEndTime,
        FormFields.shiftStartTime,
        FormFields.substitutingFor,
      ];

      return performValidationOnFields;
    default:
      return performValidationOnFields;
  }
};

export const getRequestPayload = (
  userRole: ProviderRoleTypes,
  state: EditUserStateModel,
) => {
  let payload: object = {
    first_name: state.firstName.value,
    last_name: state.lastName.value,
    dob: state.dob.value,
    email: state.email.value.toLowerCase(),
    phone_number: `+1${state.contactNumber.value}`,
    gender: state.gender.value,
  };

  switch (userRole) {
    case ProviderRoleTypes.patient:
      payload = {
        ...payload,
        profile_image: state.editUserState.patientProfileImageUrl,
        emergency_contact: {
          name: state.emergencyContactName.value,
          phone_number: `+1${state.emergencyContactNumber.value}`,
        },
        treatment_attributes: {
          surgery_type: state.surgeryType.value,
          surgery_location: state.surgeryLocation.value
            .split(' ')[0]
            .toUpperCase(),
          physician: state.surgeon.id,
          surgery_date: convertDateStringToEpochSec(state.surgeryDate.value),
          poc: state.assignedPoc.id,
        },
      };

      return payload;
    case ProviderRoleTypes.poc:
      payload = {
        ...payload,
        patients: state.assignPatients.value?.split(','),
        physicians: state.pocAssignedUnder.value?.split(','),
      };
      return payload;
    case ProviderRoleTypes.physician:
    case ProviderRoleTypes.admin:
      payload = {
        ...payload,
        practice: state.practice.value,
        patients: state.assignPatients.value?.split(','),
        subordinates: state.assignSubordinates.value?.split(','),
      };
      return payload;
    case ProviderRoleTypes.substitute:
      payload = {
        ...payload,
        practice: state.practice.value,
        substitute_schedule: {
          start_time: convertTimeStringToEpochSec(state.shiftStartTime.value),
          end_time: convertTimeStringToEpochSec(state.shiftEndTime.value),
          days_of_week: state.shiftDays.value
            ?.split(',')
            ?.map((e: any) => getDaysOfShiftInInt(e)),
        },
        substitutes_for: state.substitutingFor.value?.split(','),
      };
      return payload;
    default:
      return payload;
  }
};

export const onUpdateState = (
  userRole: ProviderRoleTypes,
  prevState: EditUserStateModel,
): { updatedState: EditUserStateModel; isValid: boolean[] } => {
  let state = { ...prevState };

  let performValidationOnFields: FormFields[] = [];
  let isValid: boolean[] = [];
  performValidationOnFields = getFieldsToValidate(
    userRole,
    performValidationOnFields,
  );

  for (let i = 0; i < performValidationOnFields.length; i++) {
    let ele: FormFields = performValidationOnFields[i];
    switch (ele) {
      case FormFields.firstName:
        var errorMsg = validateNameText(state.firstName.value, 'First name');
        isValid.push(checkIsValid(errorMsg));

        let firstName = { ...state.firstName };
        firstName.errorMessage = errorMsg;
        state.firstName = firstName;
        break;
      case FormFields.lastName:
        var errorMsg = validateNameText(state.lastName.value, 'Last name');
        isValid.push(checkIsValid(errorMsg));

        let lastName = { ...state.lastName };
        lastName.errorMessage = errorMsg;
        state.lastName = lastName;
        break;
      case FormFields.gender:
        var errorMsg = validateDropdownText(state.gender.value);
        isValid.push(checkIsValid(errorMsg));

        let gender = { ...state.gender };
        gender.errorMessage = errorMsg;
        state.gender = gender;
        break;
      case FormFields.dob:
        var errorMsg = validateDropdownText(state.dob.value);
        isValid.push(checkIsValid(errorMsg));

        let dob = { ...state.dob };
        dob.errorMessage = errorMsg;
        state.dob = dob;
        break;
      case FormFields.email:
        var errorMsg = validateEmailText(state.email.value, 'Email');
        isValid.push(checkIsValid(errorMsg));

        let email = { ...state.email };
        email.errorMessage = errorMsg;
        state.email = email;
        break;
      case FormFields.contactNumber:
        var errorMsg = validateMobileText(
          state.contactNumber.value,
          'Contact number',
        );
        isValid.push(checkIsValid(errorMsg));

        let contactNumber = { ...state.contactNumber };
        contactNumber.errorMessage = errorMsg;
        state.contactNumber = contactNumber;
        break;
      case FormFields.emergencyContactName:
        var errorMsg = validateEmergencyNameText(
          state.emergencyContactName.value,
          'Emergency contact name',
        );
        isValid.push(checkIsValid(errorMsg));

        let emergencyContactName = { ...state.emergencyContactName };
        emergencyContactName.errorMessage = errorMsg;
        state.emergencyContactName = emergencyContactName;
        break;
      case FormFields.emergencyContactNumber:
        var errorMsg = validateMobileText(
          state.emergencyContactNumber.value,
          'Emergency contact number',
        );
        isValid.push(checkIsValid(errorMsg));

        let emergencyContactNumber = { ...state.emergencyContactNumber };
        emergencyContactNumber.errorMessage = errorMsg;
        state.emergencyContactNumber = emergencyContactNumber;
        break;
      case FormFields.surgeryType:
        var errorMsg = validateDropdownText(state.surgeryType.value);
        isValid.push(checkIsValid(errorMsg));

        let surgeryType = { ...state.surgeryType };
        surgeryType.errorMessage = errorMsg;
        state.surgeryType = surgeryType;
        break;
      case FormFields.surgeryLocation:
        var errorMsg = validateDropdownText(state.surgeryLocation.value);
        isValid.push(checkIsValid(errorMsg));

        let surgeryLocation = { ...state.surgeryLocation };
        surgeryLocation.errorMessage = errorMsg;
        state.surgeryLocation = surgeryLocation;
        break;
      case FormFields.surgeon:
        var errorMsg = validateDropdownText(state.surgeon.value);
        isValid.push(checkIsValid(errorMsg));

        let surgeon = { ...state.surgeon };
        surgeon.errorMessage = errorMsg;
        state.surgeon = surgeon;
        break;
      case FormFields.assignedPoc:
        var errorMsg = validateDropdownText(state.assignedPoc.value);
        isValid.push(checkIsValid(errorMsg));

        let assignedPoc = { ...state.assignedPoc };
        assignedPoc.errorMessage = errorMsg;
        state.assignedPoc = assignedPoc;
        break;
      case FormFields.surgeryDate:
        var errorMsg = validateDropdownText(state.surgeryDate.value);
        isValid.push(checkIsValid(errorMsg));

        let surgeryDate = { ...state.surgeryDate };
        surgeryDate.errorMessage = errorMsg;
        state.surgeryDate = surgeryDate;
        break;
      case FormFields.assignPatients:
        var errorMsg = validateDropdownText(state.assignPatients.value);
        isValid.push(checkIsValid(errorMsg));

        let assignPatients = { ...state.assignPatients };
        assignPatients.errorMessage = errorMsg;
        state.assignPatients = assignPatients;
        break;
      case FormFields.pocAssignedUnder:
        var errorMsg = validateDropdownText(state.pocAssignedUnder.value);
        isValid.push(checkIsValid(errorMsg));

        let pocAssignedUnder = { ...state.pocAssignedUnder };
        pocAssignedUnder.errorMessage = errorMsg;
        state.pocAssignedUnder = pocAssignedUnder;
        break;
      case FormFields.assignSubordinates:
        var errorMsg = validateDropdownText(state.assignSubordinates.value);
        isValid.push(checkIsValid(errorMsg));

        let assignSubordinates = { ...state.assignSubordinates };
        assignSubordinates.errorMessage = errorMsg;
        state.assignSubordinates = assignSubordinates;
        break;
      case FormFields.practice:
        var errorMsg = validateDropdownText(state.practice.value);
        isValid.push(checkIsValid(errorMsg));

        let practice = { ...state.practice };
        practice.errorMessage = errorMsg;
        state.practice = practice;
        break;
      case FormFields.shiftDays:
        var errorMsg = validateDropdownText(state.shiftDays.value);
        isValid.push(checkIsValid(errorMsg));

        let shiftDays = { ...state.shiftDays };
        shiftDays.errorMessage = errorMsg;
        state.shiftDays = shiftDays;
        break;
      case FormFields.shiftStartTime:
        var errorMsg = validateDropdownText(state.shiftStartTime.value);
        isValid.push(checkIsValid(errorMsg));

        let shiftStartTime = { ...state.shiftStartTime };
        shiftStartTime.errorMessage = errorMsg;
        state.shiftStartTime = shiftStartTime;
        break;
      case FormFields.shiftEndTime:
        var errorMsg = validateDropdownText(state.shiftEndTime.value);
        isValid.push(checkIsValid(errorMsg));

        let shiftEndTime = { ...state.shiftEndTime };
        shiftEndTime.errorMessage = errorMsg;
        state.shiftEndTime = shiftEndTime;
        break;
      case FormFields.substitutingFor:
        var errorMsg = validateDropdownText(state.substitutingFor.value);
        isValid.push(checkIsValid(errorMsg));

        let substitutingFor = { ...state.substitutingFor };
        substitutingFor.errorMessage = errorMsg;
        state.substitutingFor = substitutingFor;
        break;

      default:
        break;
    }
  }
  return { updatedState: state, isValid: isValid };
};

export const isAnyFieldChange = (state: EditUserStateModel) => {
  const {
    patientDetails,
    firstName,
    lastName,
    gender,
    dob,
    email,
    emergencyContactName,
    emergencyContactNumber,
    surgeryDate,
    surgeon,
    surgeryLocation,
    assignedPoc,
    surgeryType,
    contactNumber,
    editUserState,
  } = state || {};
  const {
    birthDate,
    patientName = '',
    gender: genderVal,
    email: emailVal,
    emergencyContactName: emergencyContactNameVal,
    emergencyContactPhone: emergencyContactPhoneVal,
    treatmentStartDate,
    physicianId,
    surgeryLocation: surgeryLocationVal,
    pocId,
    surgeryType: surgeryTypeVal = '',
    phoneNumber,
    profileImage,
  } = patientDetails || {};
  const [firstNameVal, lastNameVal] = patientName.split(' ');
  const surgeryDateVal = getDateFormattedFromString(
    treatmentStartDate ?? 0,
    'YYYY-MM-DD',
  );

  return (
    (firstName.value ? firstNameVal === firstName.value : true) &&
    (editUserState.patientProfileImageUrl
      ? profileImage === editUserState.patientProfileImageUrl
      : true) &&
    (lastName.value ? lastNameVal === lastName.value : true) &&
    (gender.value ? genderVal === gender.value : true) &&
    (dob.value ? birthDate === dob.value : true) &&
    (email.value ? emailVal === email.value : true) &&
    (emergencyContactName.value
      ? emergencyContactNameVal === emergencyContactName.value
      : true) &&
    (emergencyContactNumber.value
      ? emergencyContactPhoneVal === `+1${emergencyContactNumber.value}`
      : true) &&
    (surgeryDate.value ? surgeryDateVal === surgeryDate.value : true) &&
    (surgeon.id ? physicianId === surgeon.id : true) &&
    (surgeryLocation.value
      ? surgeryLocationVal === surgeryLocation.value
      : true) &&
    (contactNumber.value
      ? phoneNumber?.replaceAll(' ', '') === `+1${contactNumber.value}`
      : true) &&
    (assignedPoc.id ? pocId === assignedPoc.id : true) &&
    (surgeryType.value
      ? getFirstLettersOfEachWord(surgeryTypeVal) === surgeryType.value
      : true)
  );
};

export const getProviderDetails = async (providerId: string) => {
  const res = await providerClient.query({
    query: getProviderDetailsQuery,
    fetchPolicy: 'network-only',
    variables: {
      provider_id: providerId,
    },
  });

  if (res.data) {
    return res.data.getProvider;
  }
};

export const getPatients = async (
  offset: number,
  search: string,
): Promise<{ data: PatientData[]; totalCount: number }> => {
  const res = await client.query({
    query: getAllPatientsQuery,
    variables: {
      offset,
      search,
      limit: 10,
      active_status: 'ACTIVE',
      order_by: 'patient_name',
    },
  });

  if (res.data) {
    const response = res.data.getPatients;
    const parsedData = (await Promise.all(
      response?.data.map(async (ele: any) => {
        let profileImage = '';
        if (ele?.profileImage) {
          profileImage = await fetchS3Image(ele?.profileImage ?? '', 'PATIENT');
        }

        return {
          label: ele?.patientName,
          id: ele?.patientId,
          icon: profileImage,
          phoneNumber: ele?.phoneNumber,
          surgeryType: ele?.surgeryType,
        } as PatientData;
      }),
    )) as PatientData[];

    return { data: parsedData, totalCount: response?.totalCount };
  }

  return { data: [], totalCount: 0 };
};

export const getProviders = async (
  offset: number,
  search: string,
  providerType: ProviderRoleTypes[],
): Promise<{ data: Option[]; totalCount: number }> => {
  const res = await providerClient.query({
    query: getAllPhysiciansQuery,
    variables: {
      offset,
      limit: 10,
      active_status: 'ACTIVE',
      provider_type: providerType,
      search,
      order_by: 'name',
    },
  });

  if (res.data) {
    const response = res.data.getProviders;
    const parsedData = (await Promise.all(
      response?.data.map(async (ele: any) => {
        let profileImage = '';
        if (ele?.profileImage) {
          profileImage = await fetchS3Image(
            ele?.profileImage ?? '',
            'PROVIDER',
          );
        }

        return {
          label: `${ele?.firstName} ${ele?.lastName}`,
          id: ele?.providerId,
          icon: profileImage,
        } as Option;
      }),
    )) as Option[];

    return { data: parsedData, totalCount: response?.totalCount };
  }

  return { data: [], totalCount: 0 };
};

export const onEditProvider = async (
  payload: EditProviderPayload,
): Promise<{ errorCode: string; success: boolean }> => {
  const {
    firstName: first_name,
    lastName: last_name,
    providerId: provider_id,
    dob,
    primaryEmail: email,
    primaryPhone,
    secondaryEmail: secondary_email,
    secondaryPhone,
    assignedPatients,
    gender,
    profileImage: profile_image,
    pocAssignedUnder,
    role,
  } = payload || {};

  const res = await providerClient.mutate({
    mutation: editProviderMutation,
    variables: {
      input: {
        provider_id,
        dob,
        first_name,
        last_name,
        email,
        phone_number: `+1${primaryPhone}`,
        secondary_email,
        secondary_phone: `+1${secondaryPhone}`,
        patients: assignedPatients?.map((ele) => ele.id),
        gender,
        profile_image,
        role,
        physicians: pocAssignedUnder?.map((ele) => ele.id),
      },
    },
    errorPolicy: 'all',
  });

  if (res.data?.editProvider) {
    return { errorCode: '', success: true };
  }

  return { errorCode: (res?.errors?.[0] as any)?.errorType, success: false };
};

export const onEditPhysician = async (
  payload: EditPhysicianPayload,
  isSubstitute: boolean,
): Promise<{ errorCode: string; success: boolean }> => {
  const {
    providerId: provider_id,
    profileImage: profile_image,
    role,
    firstName: first_name,
    lastName: last_name,
    gender,
    dob,
    bio,
    primaryEmail: email,
    primaryPhone,
    secondaryEmail: secondary_email,
    secondaryPhone,
    assignedPatients: patients,
    subordinates: physicians,
    shiftDays,
    startTime,
    endTime,
    substitutingFor,
    practice,
  } = payload || {};

  let requestPayload = {
    provider_id,
    dob,
    first_name,
    last_name,
    email,
    bio,
    phone_number: `+1${primaryPhone}`,
    secondary_email,
    secondary_phone: `+1${secondaryPhone}`,
    gender,
    profile_image,
    role,
    practice,
  } as any;

  if (isSubstitute) {
    requestPayload = {
      ...requestPayload,
      substitute_schedule: {
        start_time: convertTimeStringToEpochSec(startTime ?? ''),
        end_time: convertTimeStringToEpochSec(endTime ?? ''),
        days_of_week: shiftDays?.map((e) => getDaysOfShiftInInt(e?.id)),
      },
      substitutes_for: substitutingFor?.map((ele) => ele.id),
    };
  } else {
    requestPayload = {
      ...requestPayload,
      subordinates: physicians?.map((e) => e.id),
      patients: patients?.map((e) => e.id),
    };
  }

  const res = await providerClient.mutate({
    mutation: editProviderMutation,
    variables: {
      input: requestPayload,
    },
    errorPolicy: 'all',
  });

  if (res.data?.editProvider) {
    return { errorCode: '', success: true };
  }

  return { errorCode: (res?.errors?.[0] as any)?.errorType, success: false };
};

export const onDeleteProfile = async (providerId: string): Promise<boolean> => {
  const res = await providerClient.mutate({
    mutation: deleteProviderMutation,
    variables: {
      provider_id: providerId,
    },
  });

  if (res.data?.deleteProvider?.success) {
    return true;
  }

  return false;
};

export const getAssignedUsers = async (
  providerId: string,
): Promise<AssignedUsers | null> => {
  const res = await providerClient.query({
    query: getAssignedUsersQuery,
    fetchPolicy: 'network-only',
    variables: {
      provider_id: providerId,
    },
  });

  if (res.data) {
    return res.data.getAssignedUsers;
  }

  return null;
};

export const snippetData = (
  assignedPhysicians: AssignedProviders[],
  assignedPatients: AssignedPatients[],
  pocFullName: string,
  pocImageUrl: string,
): SnippetItemModel[] => {
  const physicianSnippet: SnippetItemModel[] =
    assignedPhysicians.length > 0
      ? [
          {
            id: ProviderRoleTypes.physician.toString(),
            title: 'Physician',
            count: assignedPhysicians.length,
            size: 'md',
            popperData: {
              items: assignedPhysicians.map((ele) => ({
                name: `${ele.firstName} ${ele.lastName}`,
                profileImage: {
                  imageType: 'PROVIDER',
                  imageUrl: ele.profileImage,
                },
              })),
              title: 'Physician',
            },
            profileImage: {
              imageType: 'PROVIDER',
              imageUrl: assignedPhysicians?.[0]?.profileImage,
            } as const,
          },
        ]
      : [];

  const patientSnippet: SnippetItemModel[] =
    assignedPatients.length > 0
      ? [
          {
            id: ProviderRoleTypes.patient.toString(),
            title: 'Patients',
            count: assignedPatients.length,
            size: 'md',
            popperData: {
              items: assignedPatients.map((ele) => ({
                name: `${ele.firstName} ${ele.lastName}`,
                profileImage: {
                  imageType: 'PATIENT',
                  imageUrl: ele.profileImage,
                },
              })),
              title: 'Patients',
            },
            profileImage: {
              imageType: 'PATIENT',
              imageUrl: assignedPatients?.[0]?.profileImage,
            } as const,
          },
        ]
      : [];

  return [
    ...physicianSnippet,
    {
      id: ProviderRoleTypes.poc.toString(),
      isActive: true,
      title: pocFullName,
      profileImage: {
        imageType: 'PROVIDER',
        imageUrl: pocImageUrl,
      },
    },
    ...patientSnippet,
  ];
};

export const snippetPhysicianData = (
  assignedPhysicians: AssignedProviders[],
  assignedPatients: AssignedPatients[],
  physicianFullName: string,
  physicianImageUrl: string,
): SnippetItemModel[] => {
  const pocSnippet: SnippetItemModel[] =
    assignedPhysicians.length > 0
      ? [
          {
            id: ProviderRoleTypes.poc.toString(),
            title: 'Subordinates',
            count: assignedPhysicians.length,
            size: 'md',
            popperData: {
              items: assignedPhysicians.map((ele) => ({
                name: `${ele.firstName} ${ele.lastName}`,
                profileImage: {
                  imageType: 'PROVIDER',
                  imageUrl: ele.profileImage,
                },
              })),
              title: 'Subordinates',
            },
            profileImage: {
              imageType: 'PROVIDER',
              imageUrl: assignedPhysicians?.[0]?.profileImage,
            } as const,
          },
        ]
      : [];

  const patientSnippet: SnippetItemModel[] =
    assignedPatients.length > 0
      ? [
          {
            id: ProviderRoleTypes.patient.toString(),
            title: 'Patients',
            count: assignedPatients.length,
            size: 'md',
            popperData: {
              items: assignedPatients.map((ele) => ({
                name: `${ele.firstName} ${ele.lastName}`,
                profileImage: {
                  imageType: 'PATIENT',
                  imageUrl: ele.profileImage,
                },
              })),
              title: 'Patients',
            },
            profileImage: {
              imageType: 'PATIENT',
              imageUrl: assignedPatients?.[0]?.profileImage,
            } as const,
          },
        ]
      : [];

  return [
    {
      id: ProviderRoleTypes.physician.toString(),
      isActive: true,
      title: physicianFullName,
      profileImage: {
        imageType: 'PROVIDER',
        imageUrl: physicianImageUrl,
      },
    },
    ...pocSnippet,
    ...patientSnippet,
  ];
};

export const isPocFormChange = (
  details: PocDetails | null,
  currentData: EditPocSchemaFormDataType,
  profileImageUrl: string,
  assignedProviders: AssignedProviders[],
  assignedPatientsVal: AssignedPatients[],
) => {
  const {
    firstName,
    lastName,
    gender,
    dob,
    primaryContactNumber,
    primaryEmail,
    secondaryContactNumber,
    secondaryEmail,
    assignedPatients,
    pocAssignedUnder,
  } = currentData || {};
  const {
    email,
    firstName: firstNameVal,
    lastName: lastNameVal,
    gender: genderVal,
    dob: dobVal,
    phoneNumber,
    profileImage,
    secondaryEmail: secondaryEmailVal,
    secondaryPhone,
  } = details || {};

  return (
    (firstName ? firstNameVal === firstName : true) &&
    (profileImageUrl ? profileImage === profileImageUrl : true) &&
    (lastName ? lastNameVal === lastName : true) &&
    (gender ? genderVal === gender : true) &&
    (dob ? dobVal === dob : true) &&
    (email ? primaryEmail === email : true) &&
    (pocAssignedUnder.length
      ? arraysEqual(
          assignedProviders.map((e) => ({ id: e.providerId })),
          pocAssignedUnder,
        )
      : true) &&
    (assignedPatients.length
      ? arraysEqual(
          assignedPatientsVal.map((e: any) => ({ id: e.patientId })),
          assignedPatients,
        )
      : true) &&
    (primaryContactNumber
      ? phoneNumber?.replaceAll(' ', '').replace('+1', '') ===
        primaryContactNumber
      : true) &&
    (secondaryEmail ? secondaryEmailVal === secondaryEmail : true) &&
    (secondaryContactNumber
      ? secondaryPhone?.replaceAll(' ', '').replace('+1', '') ===
        secondaryContactNumber
      : true)
  );
};

export const isPhysicianFormChange = (
  details: PhysicianDetails | null,
  currentData: EditPhysicianSchemaFormDataType,
  profileImageUrl: string,
  assignedProviders: AssignedProviders[],
  assignedPatientsVal: AssignedPatients[],
) => {
  const {
    firstName,
    lastName,
    gender,
    dob,
    primaryContactNumber,
    primaryEmail,
    secondaryContactNumber,
    secondaryEmail,
    bio,
    practice,
    assignSubordinates,
    assignedPatients,
  } = currentData || {};
  const {
    email,
    firstName: firstNameVal,
    lastName: lastNameVal,
    gender: genderVal,
    dob: dobVal,
    phoneNumber,
    profileImage,
    secondaryEmail: secondaryEmailVal,
    secondaryPhone,
    bio: bioVal,
    practice: practiceVal,
  } = details || {};

  return (
    (firstName ? firstNameVal === firstName : true) &&
    (profileImageUrl ? profileImage === profileImageUrl : true) &&
    (lastName ? lastNameVal === lastName : true) &&
    (bio ? bioVal === bio : true) &&
    (practice ? practiceVal === practice : true) &&
    (assignSubordinates?.length
      ? arraysEqual(
          assignedProviders.map((e: any) => ({ id: e.providerId })),
          assignSubordinates,
        )
      : true) &&
    (assignedPatients?.length
      ? arraysEqual(
          assignedPatientsVal.map((e: any) => ({ id: e.patientId })),
          assignedPatients,
        )
      : true) &&
    (gender ? genderVal === gender : true) &&
    (dob ? dobVal === dob : true) &&
    (email ? primaryEmail === email : true) &&
    (primaryContactNumber
      ? phoneNumber?.replaceAll(' ', '').replace('+1', '') ===
        primaryContactNumber
      : true) &&
    (secondaryEmail ? secondaryEmailVal === secondaryEmail : true) &&
    (secondaryContactNumber
      ? secondaryPhone?.replaceAll(' ', '').replace('+1', '') ===
        secondaryContactNumber
      : true)
  );
};

export const isSubstituteFormChange = (
  details: PhysicianDetails | null,
  currentData: EditSubstituteSchemaFormDataType,
  profileImageUrl: string,
  assignedProviders: AssignedProviders[],
) => {
  const {
    firstName,
    lastName,
    gender,
    dob,
    primaryContactNumber,
    primaryEmail,
    secondaryContactNumber,
    secondaryEmail,
    bio,
    practice,
    shiftDays,
    startTime,
    substitutingFor = [],
    endTime,
  } = currentData || {};
  const {
    email,
    firstName: firstNameVal,
    lastName: lastNameVal,
    gender: genderVal,
    dob: dobVal,
    phoneNumber,
    profileImage,
    secondaryEmail: secondaryEmailVal,
    secondaryPhone,
    bio: bioVal,
    practice: practiceVal,
    schedule,
  } = details || {};

  return (
    (firstName ? firstNameVal === firstName : true) &&
    (profileImageUrl ? profileImage === profileImageUrl : true) &&
    (lastName ? lastNameVal === lastName : true) &&
    (bio ? bioVal === bio : true) &&
    (practice ? practiceVal === practice : true) &&
    (gender ? genderVal === gender : true) &&
    (dob ? dobVal === dob : true) &&
    (email ? primaryEmail === email : true) &&
    (primaryContactNumber
      ? phoneNumber?.replaceAll(' ', '').replace('+1', '') ===
        primaryContactNumber
      : true) &&
    (secondaryEmail ? secondaryEmailVal === secondaryEmail : true) &&
    (secondaryContactNumber
      ? secondaryPhone?.replaceAll(' ', '').replace('+1', '') ===
        secondaryContactNumber
      : true) &&
    (startTime
      ? useTimezoneOnEpoch(parseInt(schedule?.startTime ?? '')).format(
          TIME_FORMAT,
        ) === startTime
      : true) &&
    (endTime
      ? useTimezoneOnEpoch(parseInt(schedule?.endTime ?? '')).format(
          TIME_FORMAT,
        ) === endTime
      : true) &&
    (shiftDays?.length
      ? arraysEqual(
          schedule?.daysOfWeek.map((e) => ({
            id: getDaysOfShiftInString(e),
            label: getDaysOfShiftInString(e),
          })) ?? [],
          shiftDays,
        )
      : true) &&
    (substitutingFor.length
      ? arraysEqual(
          assignedProviders.map((e) => ({ id: e.providerId })),
          substitutingFor,
        )
      : true)
  );
};

export const getPractice = (t: any): Option[] => {
  return [
    { id: 'PHYSIO', label: t('physio') },
    { id: 'ORTHO', label: t('ortho') },
  ];
};

export const getErrorMessage = (code: string, setError: any) => {
  switch (code) {
    case 'EMAIL_ALREADY_USED':
      setError('primaryEmail', { message: 'emailAlreadyUsed' });
      break;
    case 'PHONE_NUMBER_ALREADY_USED':
      setError('primaryContactNumber', { message: 'phoneAlreadyUsed' });
      break;
    case 'SECONDARY_EMAIL_ALREADY_USED':
      setError('secondaryEmail', {
        message: 'secondaryEmailAlreadyUsed',
      });
      break;
    case 'SECONDARY_PHONE_ALREADY_USED':
      setError('secondaryContactNumber', {
        message: 'secondaryPhoneAlreadyUsed',
      });
      break;
  }
};

export const uploadFileOnS3 = (fileKey: string, file: File) => {
  Amplify.configure({
    ...(AWS_CONFIG as any),
    Storage: {
      S3: {
        bucket: process.env.NEXT_PUBLIC_ADMIN_S3_BUCKET ?? '',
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
