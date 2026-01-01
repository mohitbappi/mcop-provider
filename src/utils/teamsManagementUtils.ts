import {
  GenderType,
  PainStatusType,
  PatientConditionType,
  ProfileState,
  ProviderRoleTypes,
  SortType,
  SpecialityType,
} from '@/utils/enums';
import { convertDateStringToEpochSec, getDobRange } from '@/utils/helpers';
import { FilterStateModel } from '@/lib/models/filter';
import { Option } from '@/lib/models/customDropdown';

const specialityMap = {
  hip: SpecialityType.hip,
  knee: SpecialityType.knee,
};

const genderMap = {
  male: GenderType.male,
  female: GenderType.female,
  other: GenderType.other,
};

const patientConditionMap = {
  needAttention: PatientConditionType.na,
  doingWell: PatientConditionType.dw,
};

const painStatusMap = {
  severe: PainStatusType.high,
  moderate: PainStatusType.mid,
  low: PainStatusType.low,
};

const mapToEnum = (values: string[], enumMap: { [key: string]: any }) =>
  values
    .map((value) => enumMap[value] ?? null)
    .filter((value) => value !== null);

export const mapFiltersToProviderFilters = (
  filterState: FilterStateModel,
  profileState: ProfileState,
  currentTab: ProviderRoleTypes,
) => {
  const tabState = filterState?.[profileState]?.[currentTab];
  const filters: any = {};

  if (tabState?.ageGroup) {
    filters.dob = getDobRange(tabState.ageGroup);
  }

  if (tabState?.gender) {
    filters.gender = mapToEnum(tabState.gender as string[], genderMap);
  }

  if (tabState?.specialist) {
    filters.speciality = mapToEnum(
      tabState.specialist as string[],
      specialityMap,
    );
  }

  if (tabState?.type?.length > 0) {
    filters.provider_type = tabState?.type
      ?.map((type: string) => {
        if (type === 'team') {
          return currentTab == ProviderRoleTypes.physician
            ? ProviderRoleTypes.physician
            : ProviderRoleTypes.poc;
        } else if (type === 'substitute') {
          return ProviderRoleTypes.substitute;
        }
        return null;
      })
      .filter((type: ProviderRoleTypes | null) => type !== null);
  }

  return filters;
};

export const mapFiltersToPatientFilter = (
  filterState: FilterStateModel,
  profileState: ProfileState,
  currentTab: ProviderRoleTypes,
) => {
  const tabState = filterState?.[profileState]?.[currentTab];
  const filters: any = {};

  if (tabState?.ageGroup) {
    filters.dob = getDobRange(tabState.ageGroup);
  }

  if (tabState?.surgeryDate?.[0]) {
    const surgeryDate = tabState.surgeryDate;
    const startDate = convertDateStringToEpochSec(surgeryDate?.[0]);
    const endDate = convertDateStringToEpochSec(surgeryDate?.[1]);
    filters.surgeryDate = [startDate, endDate];
  }
  if (tabState?.pod) {
    filters.pod = tabState.pod;
  }

  if (tabState?.surgeon) {
    const providers = tabState.surgeon as Option[];
    filters.providers = providers.map((e) => e.id);
  }

  if (tabState?.surgeryType) {
    filters.surgeryType = mapToEnum(
      tabState.surgeryType as string[],
      specialityMap,
    );
  }

  if (tabState?.gender) {
    filters.gender = mapToEnum(tabState.gender as string[], genderMap);
  }

  if (tabState?.painStatus) {
    filters.painStatus = mapToEnum(
      tabState.painStatus as string[],
      painStatusMap,
    );
  }

  if (tabState?.patientCondition) {
    filters.condition = mapToEnum(
      tabState.patientCondition as string[],
      patientConditionMap,
    );
  }

  return filters;
};

export const providersOrderbyMapping: { [key: string]: string } = {
  name: 'name',
  email: 'email',
  phoneNumber: 'phone_number',
  age: 'dob',
  gender: 'gender',
  patientAssigned: 'patient_assigned',
  subordinates: 'provider_assigned',
  userType: 'is_substitute',
  createdAt: 'created_at',
};

export const patientsOrderbyMapping: { [key: string]: string } = {
  name: 'patient_name',
  email: 'email',
  phoneNumber: 'phone_number',
  age: 'birth_date',
  surgeryDate: 'treatment_start_date',
  recoveryScore: 'trajectory_score',
  assignedTo: 'physician_name',
  pod: 'pod',
  painStatus: 'pain_avg',
  gender: 'gender',
  dob: 'birth_date',
};

export const patchSortType = (
  orderBy: string,
  sortType: SortType | undefined,
) => {
  if (!sortType) {
    return undefined;
  }
  if (['age', 'painStatus'].includes(orderBy)) {
    return sortType === SortType.asc ? SortType.desc : SortType.asc;
  }
  return sortType;
};

export const archivedOptions = (t: any) => [
  {
    label: t('unarchive'),
    value: 'unarchive',
  },
  {
    label: t('delete'),
    value: 'delete',
  },
  {
    label: t('analytics'),
    value: 'analytics',
  },
];
