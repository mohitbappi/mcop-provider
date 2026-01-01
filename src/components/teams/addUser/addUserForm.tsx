import { useDispatch } from 'react-redux';
import {
  onHandleChange,
  onUpdateIsAdmin,
  onUpdateIsSubstitute,
  onFetchPatients,
  onFetchPhysicians,
} from '@/lib/redux/addUserSlice/addUserSlice';
import { PatientForm } from './userForms/patientForm';
import { FormFields, ProviderRoleTypes } from '@/utils/enums';
import { useSelector } from 'react-redux';
import { StoreType } from '@/lib/redux/store';
import { AddUserStateModel } from '@/lib/models/addUserStateModel';
import { PocForm } from './userForms/pocForm';
import { AddUserFormProps } from '@/lib/models/addUserForm';
import { PhysicianForm } from './userForms/physicianForm';

export const AddUserForm = (props: AddUserFormProps) => {
  const { selectedTab } = props || {};
  const dispatch = useDispatch();
  const { userState } = useSelector<StoreType, AddUserStateModel>(
    (state) => state.addUserReducer,
  );

  const onHandleField = (key: FormFields, value: string) => {
    dispatch(onHandleChange({ key, value }));
  };

  const onGetPhysicians = (role: ProviderRoleTypes) => {
    if (userState.physicians.length === 0) {
      dispatch(
        onFetchPhysicians({
          offset: 0,
          limit: 10,
          providerType: role,
        }),
      );
    }
  };

  const onGetMorePhysicians = (role: ProviderRoleTypes) => {
    if (
      userState.physicians.length < userState.totalCount &&
      !userState.paginationLoading
    ) {
      dispatch(
        onFetchPhysicians({
          offset: userState.offset + 10,
          limit: 10,
          search: userState.searchVal,
          providerType: role,
        }),
      );
    }
  };

  const onSearchPhysicians = (val: string, role: ProviderRoleTypes) => {
    dispatch(
      onFetchPhysicians({
        offset: 0,
        limit: 10,
        search: val,
        providerType: role,
      }),
    );
  };

  const onGetPatients = () => {
    if (userState.patientsList.length === 0) {
      dispatch(onFetchPatients({ offset: 0, limit: 10 }));
    }
  };

  const onGetMorePatients = () => {
    if (
      userState.patientsList.length < userState.patientsTotalCount &&
      !userState.patientsPaginationLoading
    ) {
      dispatch(
        onFetchPatients({
          offset: userState.patientsOffset + 10,
          limit: 10,
          search: userState.patientsSearchVal,
        }),
      );
    }
  };

  const onSearchPatients = (val: string) => {
    dispatch(
      onFetchPatients({
        offset: 0,
        limit: 10,
        search: val,
      }),
    );
  };

  const getUserForm = () => {
    switch (selectedTab) {
      case ProviderRoleTypes.poc.toString():
        return (
          <PocForm
            onHandleField={onHandleField}
            onGetPhysicians={onGetPhysicians}
            onGetMorePhysicians={onGetMorePhysicians}
            onSearchPhysicians={onSearchPhysicians}
            onGetPatients={onGetPatients}
            onGetMorePatients={onGetMorePatients}
            onSearchPatients={onSearchPatients}
          />
        );
      case ProviderRoleTypes.patient.toString():
        return (
          <PatientForm
            onHandleField={onHandleField}
            onGetPhysicians={onGetPhysicians}
            onGetMorePhysicians={onGetMorePhysicians}
            onSearchPhysicians={onSearchPhysicians}
          />
        );
      case ProviderRoleTypes.physician.toString():
        return (
          <PhysicianForm
            onHandleField={onHandleField}
            onGetPhysicians={onGetPhysicians}
            onGetMorePhysicians={onGetMorePhysicians}
            onSearchPhysicians={onSearchPhysicians}
            onGetPatients={onGetPatients}
            onGetMorePatients={onGetMorePatients}
            onSearchPatients={onSearchPatients}
            updateIsSubstitute={(val) => {
              dispatch(onUpdateIsSubstitute(val));
              dispatch(onUpdateIsAdmin(false));
            }}
            updateIsAdmin={(val) => {
              dispatch(onUpdateIsAdmin(val));
            }}
          />
        );
    }
  };

  return getUserForm();
};
