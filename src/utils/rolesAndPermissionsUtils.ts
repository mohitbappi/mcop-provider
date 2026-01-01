'use client';

import {
  GenderType,
  ProfileState,
  ProviderRoleTypes,
  SortType,
  SpecialityType,
} from '@/utils/enums';
import { getDobRange } from '@/utils/helpers';
import { FilterStateModel } from '@/lib/models/filter';

const specialityMap = {
  hip: SpecialityType.hip,
  knee: SpecialityType.knee,
};

const genderMap = {
  male: GenderType.male,
  female: GenderType.female,
  other: GenderType.other,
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

export const patchSortType = (orderBy: string, sortType: SortType | undefined) => {
  if (!sortType) {
    return undefined;
  }
  if (['age', 'painStatus'].includes(orderBy)) {
    return sortType === SortType.asc ? SortType.desc : SortType.asc;
  }
  return sortType;
};