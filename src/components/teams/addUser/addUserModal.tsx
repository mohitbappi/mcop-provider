import { ModalRefProps } from '@/lib/models/modalComponent';
import { useTranslations } from 'next-intl';
import { forwardRef, useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { ModalComponent } from '@/components/modal';
import { AddUserForm } from '@/components/teams/addUser/addUserForm';
import { ITabsData } from '@/lib/models/tabs';
import {
  onAddUser,
  onClearAllFields,
  onHandleChange,
  onUpdateIsAdmin,
  onUpdateIsSubstitute,
} from '@/lib/redux/addUserSlice/addUserSlice';
import { FormFields, ProviderRoleTypes } from '@/utils/enums';
import { getRolesUsingString, hasPermissions } from '@/utils/helpers';
import { SubstituteToggleField } from '@/components/teams/inputFields/substitueToggleField';
import { AdminToggleField } from '@/components/teams/inputFields/adminToggleField';
import { useIsMobile } from '@/lib/appHooks/useIsMobile';
import { useSelector } from 'react-redux';
import { StoreType } from '@/lib/redux/store';
import { AddUserStateModel } from '@/lib/models/addUserStateModel';
import { Tabs } from '@/components/tabs';
import { GlobalStateModel } from '@/lib/models/globalStateModel';

const addUserModal = (
  props: { onCloseModal: () => void },
  ref: React.Ref<ModalRefProps | undefined>,
) => {
  const { onCloseModal } = props || {};
  const t = useTranslations();
  const dispatch = useDispatch();
  const [selectedTab, setSelectedTab] = useState(
    ProviderRoleTypes.physician.toString(),
  );
  const { isMobile } = useIsMobile();
  const state = useSelector<StoreType, AddUserStateModel>(
    (state) => state.addUserReducer,
  );

  const { userData, rolesConfig } = useSelector<StoreType, GlobalStateModel>(
    (state) => state.globalReducer,
  );

  const addUserTabs: ITabsData[] = [
    hasPermissions(userData?.role, 'addPhysician', rolesConfig) && {
      label: t('physician'),
      value: ProviderRoleTypes.physician.toString(),
    },
    hasPermissions(userData?.role, 'addPoc', rolesConfig) && {
      label: t('poc'),
      value: ProviderRoleTypes.poc.toString(),
    },
    hasPermissions(userData?.role, 'addPatient', rolesConfig) && {
      label: t('patient'),
      value: ProviderRoleTypes.patient.toString(),
    },
  ].filter((tab) => tab !== false) as ITabsData[];

  const getButtonLabel = () => {
    switch (selectedTab) {
      case ProviderRoleTypes.physician.toString():
        return t('addSendInvite');
      case ProviderRoleTypes.poc.toString():
        return t('addSendInvite');
      case ProviderRoleTypes.patient.toString():
        return t('addPatient');
    }
  };

  useEffect(() => {
    if (addUserTabs.length > 0  && !addUserTabs.some(tab => tab.value === selectedTab)) {
      setSelectedTab(addUserTabs[0].value);
    }
  }, [addUserTabs]);

  return (
    <ModalComponent
      ref={ref}
      width='lg:w-[740px] md:w-[740px]'
      title={`+ ${t('addProfile')}`}
      primaryButtonLabel={getButtonLabel()}
      primaryButtonLoading={state.userState.isAddUserLoading}
      onPressedPrimaryButton={() => {
        dispatch(
          onAddUser({
            prevState: state,
            userRole: state.userState.isSubstitute
              ? ProviderRoleTypes.substitute
              : state.userState.isAdmin
                ? ProviderRoleTypes.admin
                : getRolesUsingString(selectedTab),
          }),
        );
      }}
      bottomChild={
        !isMobile &&
        selectedTab === ProviderRoleTypes.physician.toString() && (
          <div className='flex items-center'>
            <SubstituteToggleField
              updateIsSubstitute={(val) => {
                dispatch(onUpdateIsSubstitute(val));
                dispatch(onUpdateIsAdmin(false));
                dispatch(
                  onHandleChange({
                    key: FormFields.assignSubordinates,
                    value: '',
                  }),
                );
              }}
              checked={state.userState.isSubstitute}
            />
            <div className='ml-[83px]' />
            <AdminToggleField
              updateIsAdmin={(val) => {
                dispatch(onUpdateIsAdmin(val));
              }}
              isAdmin={state.userState.isAdmin}
              isSubstitute={state.userState.isSubstitute}
            />
          </div>
        )
      }
      onClose={() => {
        dispatch(onClearAllFields());
        onCloseModal();
      }}
    >
      <div className='flex flex-col items-center pb-[100px]'>
        <Tabs
          key={'user_model'}
          tabsData={addUserTabs}
          onValueChange={(_, val) => {
            setSelectedTab(val);
            dispatch(onClearAllFields());
          }}
          defaultValue={selectedTab}
        />
        <div className='mt-7' />
        <AddUserForm selectedTab={selectedTab} />
      </div>
    </ModalComponent>
  );
};

export const AddUserModal = forwardRef(addUserModal);
