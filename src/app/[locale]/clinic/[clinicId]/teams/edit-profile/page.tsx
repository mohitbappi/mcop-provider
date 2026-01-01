'use client';

import { CommonHeader } from '@/components/commonHeader';
import { EditPatientForm } from '@/components/teams/editProfile/editUserForms';
import { EditPhysicianForm } from '@/components/teams/editProfile/editUserForms/editPhysicianForm';
import { EditPocForm } from '@/components/teams/editProfile/editUserForms/editPocForm';
import { EditSubstituteForm } from '@/components/teams/editProfile/editUserForms/editSubstituteForm';
import { EditUserStateModel } from '@/lib/models/editUserStateModel';
import { GlobalStateModel } from '@/lib/models/globalStateModel';
import {
  onClearAllFields,
  onFetchProviders,
  onHandleChange,
} from '@/lib/redux/editUserSlice/editUserSlice';
import { StoreType } from '@/lib/redux/store';
import { FormFields, ProviderRoleTypes } from '@/utils/enums';
import { capitalizeFirstLetter, hasPermissions } from '@/utils/helpers';
import { useTranslations } from 'next-intl';
import { useRouter, useSearchParams } from 'next/navigation';
import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

const EditProfilePage = () => {
  const t = useTranslations();
  const router = useRouter();

  const searchParams = useSearchParams();
  const userId = searchParams.get('userId') ?? '';
  const providerType = searchParams.get('providerType') ?? '';
  const changedRole = searchParams.get('changeRole') ? true : false;

  if (!userId || !providerType) {
    router.push('/en/clinic/1/teams');
  }

  const dispatch = useDispatch();
  const state = useSelector<StoreType, EditUserStateModel>(
    (state) => state.editUserReducer,
  );

  const { editUserState } = state;

  const onHandleField = (key: FormFields, value: string, id?: string) => {
    dispatch(onHandleChange({ key, value, ...(!!id && { id }) }));
  };

  const onGetPhysicians = (
    providerType:
      | ProviderRoleTypes.physician
      | ProviderRoleTypes.poc = ProviderRoleTypes.physician,
    loadMore: boolean = false,
  ) => {
    const isPhysician = providerType === ProviderRoleTypes.physician;
    const providers = isPhysician
      ? editUserState.physicians
      : editUserState.pocs;
    const totalCount = isPhysician
      ? editUserState.physiciansTotalCount
      : editUserState.pocsTotalCount;

    if (
      (!loadMore && providers.length === 0) ||
      (loadMore &&
        providers.length < totalCount &&
        !editUserState.paginationLoading)
    ) {
      const offset = loadMore ? editUserState.offset + 10 : 0;
      dispatch(
        onFetchProviders({
          offset,
          limit: 10,
          search: loadMore ? editUserState.searchVal : undefined,
          providerType,
        }),
      );
    }
  };

  const onSearchPhysicians = (
    val: string,
    providerType:
      | ProviderRoleTypes.physician
      | ProviderRoleTypes.poc = ProviderRoleTypes.physician,
  ) => {
    dispatch(
      onFetchProviders({
        offset: 0,
        limit: 10,
        search: val,
        providerType,
      }),
    );
  };

  const { userData, rolesConfig } = useSelector<StoreType, GlobalStateModel>(
    (state) => state.globalReducer,
  );

  useEffect(() => {
    const canEdit =
    (hasPermissions(
      userData?.role, 
      'editOwnProfile', 
      rolesConfig
    ) && userData?.userId === userId) || 
      hasPermissions(
        userData?.role, 
        `edit${capitalizeFirstLetter(providerType.toLowerCase())}Profile`, 
        rolesConfig
      );
  
    if (!canEdit) {
      router.back();
    }
  }, [userData, rolesConfig, providerType, userId]);

  const getUserForm = () => {
    switch (providerType) {
      case ProviderRoleTypes.patient.toString():
        return (
          <EditPatientForm
            userId={userId}
            onHandleField={onHandleField}
            onGetPhysicians={onGetPhysicians}
            onSearchPhysicians={onSearchPhysicians}
          />
        );

      case ProviderRoleTypes.admin.toString():
        return (
          <EditPhysicianForm
            userId={userId}
            changedRole={ProviderRoleTypes.admin.toString()}
          />
        );
      case ProviderRoleTypes.poc.toString():
        return (
          <EditPocForm
            userId={userId}
            changedRole={changedRole}
          />
        );
      case ProviderRoleTypes.physician.toString():
        return (
          <EditPhysicianForm
            userId={userId}
            changedRole={changedRole}
          />
        );
      case ProviderRoleTypes.substitute.toString():
        return (
          <EditSubstituteForm
            userId={userId}
            changedRole={changedRole}
          />
        );
      default:
        return <></>;
    }
  };

  return (
    <div className='flex flex-col xs:w-fit sm:w-full z-0'>
      <CommonHeader
        title={t('editProfile')}
        paddingHorizontal='px-7'
        hasBack
        onBackClick={() => {
          if (changedRole) {
            router.replace('/en/clinic/1/roles-permissions');
          } else {
            router.back();
          }
          setTimeout(() => dispatch(onClearAllFields()), 300);
        }}
      />
      {getUserForm()}
    </div>
  );
};

export default EditProfilePage;
