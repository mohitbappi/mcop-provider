'use client';

import { useTranslations } from 'next-intl';
import Image from 'next/image';
import {
  SyntheticEvent,
  useCallback,
  useEffect,
  useRef,
  useState,
} from 'react';
import {
  exclaimationIcon,
  notes,
  questionCircle,
  rightArrow,
} from '../../../../../../public/assets/images';
import { Tabs } from '@/components/tabs';
import { notFound, useRouter, useSearchParams } from 'next/navigation';
import { ProfileState, ProviderRoleTypes } from '@/utils/enums';
import { useDispatch, useSelector } from 'react-redux';
import {
  onGetProviders,
  onGetProvidersCount,
  onSearch,
  setCurrentTab,
  setSearch,
  setSortType,
} from '@/lib/redux/rolesAndPermissionsSlice/rolesAndPermissionsSlice';
import { StoreType } from '@/lib/redux/store';
import {
  isModalOpen,
  RolesAndPermissionsStateModel,
} from '@/lib/models/rolesAndPermissionsReduxModels';
import { SearchField } from '@/components/searchField';
import { debounce } from 'lodash';
import { DataTable } from '@/components/dataTable';
import { FetchPolicy } from '@apollo/client';
import { ModalRefProps } from '@/lib/models/modalComponent';
import { ModalComponent } from '@/components/modal';
import { Option } from '@/lib/models/customDropdown';
import { DataTableSort } from '@/lib/models/dataTable';
import { CustomDropdown } from '@/components/customDropdown';
import { GlobalStateModel } from '@/lib/models/globalStateModel';
import { hasPermissions } from '@/utils/helpers';

const RolesAndPermissionsPage = () => {
  const t = useTranslations();
  const router = useRouter();
  const dispatch = useDispatch();
  const searchParams = useSearchParams();
  const [pagination, setPagination] = useState({
    pageIndex: 0,
    pageSize: 10,
  });
  const modalRef = useRef<ModalRefProps>();
  const [isModalOpen, setIsModalOpen] = useState<isModalOpen>({});
  const [changeRoleDropdownSelected, setChangeRoleDropdownSelected] =
    useState(false);
  const [tabsData, setTabsData] = useState([
    {
      label: `${t('admins')} (${0})`,
      value: ProviderRoleTypes.admin,
    },
    {
      label: `${t('physicians')} (${0})`,
      value: ProviderRoleTypes.physician,
    },
    { label: `${t('poc')} (${0})`, value: ProviderRoleTypes.poc },
  ]);

  const {
    currentTab,
    column,
    tableData,
    searchValue,
    searchText,
    pocCount,
    physicianCount,
    adminCount,
    isLoading,
    sortObj,
  } = useSelector<StoreType, RolesAndPermissionsStateModel>(
    (state) => state.rolesAndPermissionsReducer || {},
  );

  const ChangeRoleDropdown = [
    { label: t('admin'), id: ProviderRoleTypes.admin.toString() },
    {
      label: t('physician'),
      id: ProviderRoleTypes.physician.toString(),
    },
    {
      label: t('substitute'),
      id: ProviderRoleTypes.substitute.toString(),
    },
    { label: t('poc'), id: ProviderRoleTypes.poc.toString() },
  ];

  const modelType = {
    CHANGE_ROLE: 'changeRole',
    VIEW_LOGS: 'viewLogs',
  };

  const { userData, rolesConfig } = useSelector<StoreType, GlobalStateModel>(
    (state) => state.globalReducer,
  );

  useEffect(() => {
    if (!hasPermissions(userData?.role, 'roleAndPermissions', rolesConfig)) {
      return router.push('/en/not-found');
    }
  }, []);

  useEffect(() => {
    onCallApi('network-only', currentTab);
  }, []);

  useEffect(() => {
    if (searchParams) {
      const modal = searchParams.get('modal');
      if (modal == modelType.CHANGE_ROLE) {
        setIsModalOpen({
          type: modal,
          title: t('changeRole'),
          userId: searchParams.get('userId') ?? undefined,
          role: searchParams.get('role') ?? undefined,
        });
        modalRef.current?.onOpenModal();
      } else if (modal == modelType.VIEW_LOGS) {
        setIsModalOpen({
          type: modal,
          title: t('viewLogs'),
          userId: searchParams.get('userId') ?? undefined,
          role: searchParams.get('role') ?? undefined,
        });
        modalRef.current?.onOpenModal();
      }
    }
  }, [searchParams]);

  useEffect(() => {
    setTabsData([
      {
        label: `${t('admins')} (${adminCount})`,
        value: ProviderRoleTypes.admin,
      },
      {
        label: `${t('physicians')} (${physicianCount})`,
        value: ProviderRoleTypes.physician,
      },
      { label: `${t('poc')} (${pocCount})`, value: ProviderRoleTypes.poc },
    ]);
  }, [pocCount, physicianCount, adminCount]);

  const debouncedDispatch = useCallback(
    debounce((value: string) => {
      if (value?.length >= 3 || !value?.length) {
        setPagination({
          pageIndex: 0,
          pageSize: 10,
        });
        dispatch(onSearch({ searchValue: value }));
      }
    }, 500),
    [],
  );

  const handleSearch = (value: string) => {
    dispatch(setSearch({ searchText: value }));
    debouncedDispatch(value);
  };

  const handleOnSort = (sortObj: DataTableSort) => {
    dispatch(setSortType({ sortObj }));
    setPagination({
      pageIndex: 0,
      pageSize: 10,
    });
  };

  const handleTabChange: <T extends ProviderRoleTypes>(
    _: SyntheticEvent,
    tabName: T,
  ) => void = (
    _: SyntheticEvent<Element, Event>,
    tabName: ProviderRoleTypes,
  ) => {
    dispatch(
      setCurrentTab({
        selectedTab: tabName,
        translation: t,
        dispatch: dispatch,
        router: router,
      }),
    );
    setPagination({
      pageIndex: 0,
      pageSize: 10,
    });
  };

  useEffect(() => {
    if (!searchValue) {
      dispatch(
        onGetProvidersCount({
          active_status: ProfileState.all,
        }),
      );
      onCallApi('network-only');
      dispatch(
        setCurrentTab({
          selectedTab: currentTab,
          translation: t,
          dispatch: dispatch,
          router: router,
        }),
      );
    }
  }, [searchValue]);

  useEffect(() => {
    if (currentTab) {
      onCallApi('network-only', currentTab);
    }
  }, [currentTab, pagination, sortObj?.sortType]);

  const onCallApi = (fetchPolicy?: FetchPolicy, _currentTab?: string) => {
    switch (_currentTab ?? currentTab) {
      case ProviderRoleTypes.physician:
        dispatch(
          onGetProviders({
            variables: {
              provider_type: [
                ProviderRoleTypes.physician,
                ProviderRoleTypes.substitute,
              ],
              offset: pagination.pageIndex * pagination.pageSize,
              limit: pagination.pageSize,
              orderBy: sortObj.headerId,
              sortType: sortObj.sortType,
              active_status: ProfileState.all,
              search: searchValue,
            },
            fetchPolicy: fetchPolicy,
          }),
        );
        break;

      case ProviderRoleTypes.poc:
        dispatch(
          onGetProviders({
            variables: {
              provider_type: [ProviderRoleTypes.poc],
              offset: pagination.pageIndex * pagination.pageSize,
              limit: pagination.pageSize,
              active_status: ProfileState.all,
              orderBy: sortObj.headerId,
              sortType: sortObj.sortType,
              search: searchValue,
            },
            fetchPolicy: fetchPolicy,
          }),
        );
        break;

      case ProviderRoleTypes.admin:
        dispatch(
          onGetProviders({
            variables: {
              active_status: ProfileState.all,
              provider_type: [ProviderRoleTypes.admin],
              limit: pagination.pageSize,
              offset: pagination.pageIndex * pagination.pageSize,
              orderBy: sortObj.headerId,
              sortType: sortObj.sortType,
              search: searchValue,
            },
            fetchPolicy,
          }),
        );
        break;

      default:
        break;
    }
  };

  return (
    <>
      <div className='bg-backgroundColor h-full space-y-6 p-6 xs:p-2'>
        <div className='flex justify-between items-center'>
          <div className='flex items-center space-x-2'>
            <span className='font-exo2 font-medium text-2xl text-textPrimary-100'>
              {t('rolesAndPermissions')}
            </span>{' '}
            <a href='roles-permissions/guideline'>
              <Image
                src={questionCircle}
                alt='questionCircle'
                className='mt-2'
              />
            </a>
          </div>
        </div>
        <div className='flex justify-between items-center flex-wrap gap-4'>
          <Tabs
            key={'roles_tabs'}
            tabsData={tabsData}
            onValueChange={handleTabChange}
            defaultValue={currentTab}
            fixedWidth={true}
            tabClassName={tabsData.length}
            altWidth=' xs:w-24 w-40'
          />
          <SearchField
            placeholder={`${t('search')}`}
            className='rounded-2xl h-13'
            onChange={handleSearch}
            value={searchText}
          />
        </div>
        <div className='table-container'>
          <div className='table-content'>
            <DataTable
              sortObj={sortObj}
              handleOnSort={handleOnSort}
              columns={column ?? []}
              data={tableData?.[currentTab]?.data}
              rowCount={tableData?.[currentTab].totalCount}
              pagination={pagination}
              setPagination={setPagination}
              isLoading={isLoading}
              currentTab={currentTab}
            />
          </div>
        </div>
      </div>
      <ModalComponent
        ref={modalRef}
        title={isModalOpen?.title || ''}
        height={isModalOpen?.type == modelType.CHANGE_ROLE ? '1/2' : ''}
        primaryButtonLabel={
          isModalOpen?.type == modelType.CHANGE_ROLE ? t('Confirm') : t('close')
        }
        primaryButtonWidth='w-44'
        primaryButtonHeight='h-10'
        secondaryButtonLabel={t('cancel')}
        secondaryButtonHeight='h-10'
        secondaryButtonWidth='w-44'
        disabledPrimaryButton={!changeRoleDropdownSelected}
        onPressedPrimaryButton={() => {
          if (isModalOpen?.type == modelType.CHANGE_ROLE) {
            router.replace(
              `/en/clinic/1/teams/edit-profile?userId=${isModalOpen.userId}&providerType=${isModalOpen.to_role}&changeRole=true`,
            );
          } else {
            modalRef.current?.onCloseModal();
          }
        }}
        onPressedSecondaryButton={() => {
          modalRef.current?.onCloseModal();
        }}
        onClose={() => {
          router.back();
          setIsModalOpen({});
          setChangeRoleDropdownSelected(false);
        }}
      >
        {isModalOpen?.type == modelType.CHANGE_ROLE ? (
          <div>
            <p className='font-exo2 font-semibold text-lg text-gray-600'>
              {t('selectTheIntendedRoleFromTheDropdownBelowToAssignItTo')}
              <strong className='text-textPrimary-100'>
                {' '}
                {isModalOpen.userId}{' '}
              </strong>
            </p>
            <p className='mt-10 font-exo2 font-semibold text-gray-600'>
              <Image
                src={exclaimationIcon}
                alt='exclaimationIcon'
                className='mr-2'
              />{' '}
              {t(
                'ChangingRoleChangesAccessAcrossDashboardCheckGuidelinesToKnowAccessLevels',
              )}{' '}
              <a
                href='roles-permissions/guideline'
                className='m-3'
              >
                {t('ViewGuidelines')}
              </a>
            </p>
            <div className='mt-14 flex justify-between items-center'>
              <CustomDropdown
                disabled
                width='w-64'
                options={[]}
                label={t('From')}
                onSelectOption={() => {}}
                defaultValues={[
                  {
                    id: isModalOpen.role ?? '',
                    label: t(isModalOpen.role),
                  },
                ]}
              />
              <Image
                alt='arrow'
                src={rightArrow}
              />
              <CustomDropdown
                label={t('To')}
                width='w-64'
                placeholder={t('PleaseSelectRole')}
                placeholderColor='text-textPrimary-100/50'
                options={ChangeRoleDropdown.filter(
                  (val) => val.id != isModalOpen.role,
                )}
                onSelectOption={(value: Option[]) => {
                  setIsModalOpen({
                    ...isModalOpen,
                    to_role: value?.[0]?.id,
                  });
                  setChangeRoleDropdownSelected(true);
                }}
              />
            </div>
            <div className='mb-24'>
              {changeRoleDropdownSelected ? (
                <p className='my-10 flex items-center font-exo2 font-semibold text-gray-600'>
                  <Image
                    src={notes}
                    alt='notes logo'
                    className='mr-3'
                  />{' '}
                  {t(
                    'OnConfirmationYouWillBeAskedToFillTheRequiredFieldsForThatRole',
                  )}
                </p>
              ) : (
                <></>
              )}
            </div>
          </div>
        ) : (
          <div className='h-3/4'>
            <p className='mb-24'>Logs are disabled. Will come soon</p>
          </div>
        )}
      </ModalComponent>
    </>
  );
};

export default RolesAndPermissionsPage;
