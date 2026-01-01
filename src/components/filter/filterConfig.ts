import {
  FilterConfigModel,
  FilterCountTrackModel,
  FilterStateModel,
  FilterStateProvidersModel,
  TeamsFilterConfigModel,
} from '@/lib/models/filter';
import { AgeGroup, PODRange } from '@/utils/constants';
import { FilterTypes, ProfileState, ProviderRoleTypes } from '@/utils/enums';
import { captureInnerWidth } from '@/utils/helpers';

const physicianFilterConfig: FilterConfigModel = {
  leftPane: [
    { type: FilterTypes.titleBlock, label: 'dataFilters', key: 'dataFilters' },
    {
      type: FilterTypes.slider,
      label: 'ageGroup',
      key: 'ageGroup',
      options: [AgeGroup.min, AgeGroup.max],
    },
    {
      type: FilterTypes.checkboxGroup,
      label: 'gender',
      key: 'gender',
      options: ['male', 'female', 'other'],
    },
    {
      type: FilterTypes.checkboxGroup,
      label: 'type',
      key: 'type',
      options: ['substitute', 'team'],
    },
  ],
  rightPane: [
    {
      type: FilterTypes.columnSelector,
      label: 'activeColumns',
      key: 'columnVisibility',
      options: [],
    },
  ],
};

const pocFilterConfig: FilterConfigModel = {
  leftPane: [
    { type: FilterTypes.titleBlock, label: 'dataFilters', key: 'dataFilters' },
    {
      type: FilterTypes.slider,
      label: 'ageGroup',
      key: 'ageGroup',
      options: [AgeGroup.min, AgeGroup.max],
    },
    {
      type: FilterTypes.checkboxGroup,
      label: 'gender',
      key: 'gender',
      options: ['male', 'female', 'other'],
    },
  ],
  rightPane: [
    {
      type: FilterTypes.columnSelector,
      label: 'activeColumns',
      key: 'columnVisibility',
      options: [],
    },
  ],
};

const patientFilterConfig: FilterConfigModel = {
  leftPane: [
    { type: FilterTypes.titleBlock, label: 'dataFilters', key: 'dataFilters' },
    {
      type: FilterTypes.slider,
      label: 'ageGroup',
      key: 'ageGroup',
      options: [AgeGroup.min, AgeGroup.max],
    },
    {
      type: FilterTypes.slider,
      label: 'pod',
      key: 'pod',
      options: [PODRange.min, PODRange.max],
    },
    {
      type: FilterTypes.checkboxGroup,
      label: 'surgeryType',
      key: 'surgeryType',
      options: ['hip', 'knee'],
    },
    {
      type: FilterTypes.checkboxGroup,
      label: 'gender',
      key: 'gender',
      options: ['male', 'female', 'other'],
    },
    {
      type: FilterTypes.checkboxGroup,
      label: 'painStatus',
      key: 'painStatus',
      options: ['severe', 'moderate', 'low'],
      hideFor: [ProfileState.pending],
    },
    {
      type: FilterTypes.checkboxGroup,
      label: 'patientCondition',
      key: 'patientCondition',
      options: ['needAttention', 'doingWell'],
      hideFor: [ProfileState.pending],
    },
    {
      type: FilterTypes.select,
      key: 'surgeon',
      label: 'surgeon',
      placeholder: 'searchPhysician',
    },
  ],
  rightPane: [
    {
      type: FilterTypes.columnSelector,
      label: 'activeColumns',
      key: 'columnVisibility',
      options: [],
    },
  ],
};

const archivedPatientFilterConfig = (
  value: FilterStateProvidersModel,
): FilterConfigModel => ({
  leftPane: [
    { type: FilterTypes.titleBlock, label: 'dataFilters', key: 'dataFilters' },
    {
      type: FilterTypes.slider,
      label: 'ageGroup',
      key: 'ageGroup',
      options: [AgeGroup.min, AgeGroup.max],
    },
    {
      type: FilterTypes.slider,
      label: 'pod',
      key: 'pod',
      options: [PODRange.min, PODRange.max],
    },
    {
      type: FilterTypes.checkboxGroup,
      label: 'surgeryType',
      key: 'surgeryType',
      options: ['hip', 'knee'],
    },
    {
      type: FilterTypes.checkboxGroup,
      label: 'gender',
      key: 'gender',
      options: ['male', 'female', 'other'],
    },
    {
      type: FilterTypes.rangeDatePicker,
      key: 'surgeryDate',
      label: 'dateOfSurgery',
      value,
    },
  ],
  rightPane: [
    {
      type: FilterTypes.columnSelector,
      label: 'activeColumns',
      key: 'columnVisibility',
      options: [],
    },
  ],
});

export const teamsFilterConfig = (
  isArchivedView = false,
  value: FilterStateProvidersModel,
): TeamsFilterConfigModel => ({
  [ProviderRoleTypes.physician]: physicianFilterConfig,
  [ProviderRoleTypes.poc]: pocFilterConfig,
  [ProviderRoleTypes.patient]: isArchivedView
    ? archivedPatientFilterConfig(value)
    : patientFilterConfig,
});

const { isTablet, isMobile, isDesktop } = captureInnerWidth();

export const initialFilterState: FilterStateModel = {
  [ProfileState.active]: {
    [ProviderRoleTypes.physician]: {
      ageGroup: [AgeGroup.min, AgeGroup.max],
      columnVisibility: {
        name: true,
        email: isDesktop,
        phoneNumber: isTablet || isDesktop,
        age: isDesktop,
        gender: isMobile || isDesktop,
        patientAssigned: true,
        userType: true,
        subordinates: false,
      },
    },
    [ProviderRoleTypes.poc]: {
      ageGroup: [AgeGroup.min, AgeGroup.max],
      columnVisibility: {
        name: true,
        email: isTablet || isDesktop,
        phoneNumber: isTablet || isDesktop,
        age: isDesktop,
        gender: isDesktop || isMobile,
        patientAssigned: true,
      },
    },
    [ProviderRoleTypes.patient]: {
      ageGroup: [AgeGroup.min, AgeGroup.max],
      pod: [PODRange.min, PODRange.max],
      columnVisibility: {
        name: true,
        recoveryScore: true,
        assignedTo: isTablet || isDesktop,
        pod: true,
        painStatus: isTablet || isDesktop,
      },
    },
  },
  [ProfileState.pending]: {
    [ProviderRoleTypes.physician]: {
      ageGroup: [AgeGroup.min, AgeGroup.max],
      columnVisibility: {
        name: true,
        email: isDesktop,
        phoneNumber: isTablet || isDesktop,
        age: isDesktop,
        gender: isMobile || isDesktop,
        createdAt: isTablet || isDesktop,
        patientAssigned: true,
        userType: false,
      },
    },
    [ProviderRoleTypes.poc]: {
      ageGroup: [AgeGroup.min, AgeGroup.max],
      columnVisibility: {
        name: true,
        email: isTablet || isDesktop,
        phoneNumber: isTablet || isDesktop,
        age: isDesktop,
        gender: isDesktop || isMobile,
        patientAssigned: true,
      },
    },
    [ProviderRoleTypes.patient]: {
      ageGroup: [AgeGroup.min, AgeGroup.max],
      pod: [PODRange.min, PODRange.max],
      columnVisibility: {
        name: true,
        email: isTablet || isDesktop,
        phoneNumber: isTablet || isDesktop,
        age: isDesktop || isMobile,
        surgeryDate: true,
        assignedTo: false,
      },
    },
  },
  [ProfileState.all]: {},
  [ProfileState.archived]: {
    [ProviderRoleTypes.physician]: {
      columnVisibility: {
        name: true,
        email: isDesktop,
        phoneNumber: isTablet || isDesktop,
        age: isDesktop,
        surgeryDate: true,
        assignedTo: false,
        painStatus: false,
      },
    },
    [ProviderRoleTypes.poc]: {
      columnVisibility: {
        name: true,
        email: isDesktop,
        phoneNumber: isTablet || isDesktop,
        age: isDesktop,
        surgeryDate: true,
        assignedTo: false,
        painStatus: false,
      },
    },
    [ProviderRoleTypes.patient]: {
      ageGroup: [AgeGroup.min, AgeGroup.max],
      pod: [PODRange.min, PODRange.max],
      columnVisibility: {
        name: true,
        gender: isTablet || isDesktop,
        age: isTablet || isDesktop,
        surgeryDate: true,
        dob: isDesktop,
        pod: true,
      },
      surgeryDate: ['', ''],
    },
  },
};

export const initialCountTrack: FilterCountTrackModel = {
  [ProfileState.active]: {
    [ProviderRoleTypes.physician]: { changesCount: 0 },
    [ProviderRoleTypes.patient]: { changesCount: 0 },
    [ProviderRoleTypes.poc]: { changesCount: 0 },
  },
  [ProfileState.pending]: {
    [ProviderRoleTypes.physician]: { changesCount: 0 },
    [ProviderRoleTypes.patient]: { changesCount: 0 },
    [ProviderRoleTypes.poc]: { changesCount: 0 },
  },
  [ProfileState.archived]: {
    [ProviderRoleTypes.physician]: { changesCount: 0 },
    [ProviderRoleTypes.patient]: { changesCount: 0 },
    [ProviderRoleTypes.poc]: { changesCount: 0 },
  },
  [ProfileState.all]: {},
};
