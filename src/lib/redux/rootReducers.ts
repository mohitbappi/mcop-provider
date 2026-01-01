'use client';

import { combineReducers } from 'redux';
import globalReducer from '@/lib/redux/globalSlice/globalSlice';
import addUserReducer from '@/lib/redux/addUserSlice/addUserSlice';
import editUserReducer from '@/lib/redux/editUserSlice/editUserSlice';
import teamsManagementReducer from '@/lib/redux/teamsManagementSlice/teamsManagementSlice';
import userProfileDetailsReducer from '@/lib/redux/userProfileDetailsSlice/userProfileDetailsSlice';
import filterReducer from '@/lib/redux/filterSlice/filterSlice';
import communicationReducer from '@/lib/redux/communicationReducer/communicationSlice';
import onboardingReducer from '@/lib/redux/onboardingSlice/onboardingSlice';
import loginReducer from '@/lib/redux/loginSlice/loginSlice';
import patientAnalyticsReducer from '@/lib/redux/patientAnalyticsSlice/patientAnalyticsSlice';
import analyticsReducer from '@/lib/redux/analyticsSlice/analyticsSlice';
import rolesAndPermissionsReducer from '@/lib/redux/rolesAndPermissionsSlice/rolesAndPermissionsSlice';
import eduResourcesReducer from '@/lib/redux/eduResourcesSlice/eduResourcesSlice';
import surgerySchedulesReducer from '@/lib/redux/surgerySchedules/surgerySchedulesSlice';
import { globalEventReducer } from '@/components/events/actions';

export const combinedReducer = combineReducers({
  globalReducer,
  addUserReducer,
  editUserReducer,
  teamsManagementReducer,
  userProfileDetailsReducer,
  filterReducer,
  communicationReducer,
  loginReducer,
  onboardingReducer,
  patientAnalyticsReducer,
  analyticsReducer,
  rolesAndPermissionsReducer,
  eduResourcesReducer,
  surgerySchedulesReducer,
  globalEventReducer,
});

export type RootState = ReturnType<typeof combinedReducer>;
