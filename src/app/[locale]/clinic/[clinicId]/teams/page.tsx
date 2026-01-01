'use client';

import { Button, GradientButton } from '@/components/button';
import { DataTable } from '@/components/dataTable';
import { TeamsFilter } from '@/components/filter';
import { GridView } from '@/components/gridView';
import { Loader } from '@/components/loader';
import { SearchField } from '@/components/searchField';
import { Tabs } from '@/components/tabs';
import { AddUserModal } from '@/components/teams/addUser/addUserModal';
import { StatusSelector } from '@/components/teams/statusSelector';
import { SurgeryScheduleModal } from '@/components/teams/surgerySchedule/surgeryScheduleModal';
import { UserProfileDetailsModal } from '@/components/teams/userProfileDetails/userProfileDetailsModal';
import { useIsMobile } from '@/lib/appHooks/useIsMobile';
import { AddUserStateModel } from '@/lib/models/addUserStateModel';
import { DataTableSort } from '@/lib/models/dataTable';
import { FilterSliceModel } from '@/lib/models/filter';
import { GlobalStateModel } from '@/lib/models/globalStateModel';
import { ModalRefProps } from '@/lib/models/modalComponent';
import { SurgerySchedulesStateModel } from '@/lib/models/surgerySchedulesStateModel';
import { ITabsData } from '@/lib/models/tabs';
import { TeamsManagementStateModel } from '@/lib/models/teamsManagementReduxModels';
import { UserProfileDetailsModalRefProps } from '@/lib/models/userProfileDetailsModalRef';
import { UserProfileDetailsStateModel } from '@/lib/models/userProfileDetailsStateModel';
import {
  onApplyFilter,
  onHandleClearFilters,
} from '@/lib/redux/filterSlice/filterSlice';
import {
  clearSurgerySchedulesSnoozeTime,
  setSurgerySchedulesSnoozeTime as setSnoozeTime,
} from '@/lib/redux/globalSlice/globalSlice';
import { StoreType } from '@/lib/redux/store';
import { currentPendingSurgerySchedule } from '@/lib/redux/surgerySchedules/surgerySchedulesSlice';
import {
  onGetPatients,
  onGetProviders,
  onGetProvidersCount,
  onSearch,
  setCurrentTab,
  setProfileState,
  setSearch,
  setSortType,
  setView,
} from '@/lib/redux/teamsManagementSlice/teamsManagementSlice';
import { AgeGroup, SURGERY_SCHEDULES_SNOOZE_TIME } from '@/utils/constants';
import {
  ProfileState,
  ProviderRoleTypes,
  SurgeryScheduleState,
  ViewType,
} from '@/utils/enums';
import {
  capitalizeFirstLetter,
  getDobRange,
  hasPermissions,
} from '@/utils/helpers';
import {
  mapFiltersToPatientFilter,
  mapFiltersToProviderFilters,
} from '@/utils/teamsManagementUtils';
import { FetchPolicy } from '@apollo/client';
import { Box, Stack } from '@mui/material';
import { PaginationState } from '@tanstack/react-table';
import dayjs from 'dayjs';
import { debounce } from 'lodash';
import { useTranslations } from 'next-intl';
import Image from 'next/image';
import { useRouter, useSearchParams } from 'next/navigation';
import {
  SyntheticEvent,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  homeIcGridViewActive,
  homeIcGridViewInactive,
  homeIcTableViewActive,
  homeIcTableViewInactive,
} from '../../../../../../public/assets/images';
import Listener from '@/components/events/Listener';

const TeamsPage = () => {
  const t = useTranslations();
  const dispatch = useDispatch();
  const searchParams = useSearchParams();
  const route = useRouter();
  const modalRef = useRef<ModalRefProps>();
  const userProfileRef = useRef<UserProfileDetailsModalRefProps>();
  const surgeryScheduleRef = useRef<ModalRefProps>();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const searchIsArchive = searchParams.get('is_archived') === 'true';
  const { isMobile } = useIsMobile();
  const [isArchivedView, setIsArchivedView] = useState(searchIsArchive);
  const [isClicked, setIsClicked] = useState(false);

  const {
    currentTab,
    profileState,
    column,
    grid,
    tableData,
    searchValue,
    searchText,
    pocCount,
    physicianCount,
    patientCount,
    isLoading,
    sortObj,
    view,
  } = useSelector<StoreType, TeamsManagementStateModel>(
    (state) => state.teamsManagementReducer,
  );

  const { filterState } = useSelector<StoreType, FilterSliceModel>(
    (state) => state.filterReducer,
  );

  const { surgerySchedules, surgerySchedulesCount } =
    useSelector<StoreType, SurgerySchedulesStateModel>(
      (state) => state.surgerySchedulesReducer,
    );

  const pageSizes: Record<ViewType, number> = {
    [ViewType.grid]: 9,
    [ViewType.table]: 10,
  };

  const initialPaginationState: PaginationState = {
    pageIndex: 0,
    pageSize: pageSizes[view],
  };

  const [pagination, setPagination] = useState<PaginationState>(
    initialPaginationState,
  );
  const initialDob = useMemo(
    () => getDobRange([AgeGroup.min, AgeGroup.max]),
    [],
  );

  const initialVariableState = {
    [ProfileState.active]: {
      [ProviderRoleTypes.physician]: { dob: initialDob },
      [ProviderRoleTypes.poc]: { dob: initialDob },
      [ProviderRoleTypes.patient]: { dob: initialDob },
    },
    [ProfileState.pending]: {
      [ProviderRoleTypes.physician]: { dob: initialDob },
      [ProviderRoleTypes.poc]: { dob: initialDob },
      [ProviderRoleTypes.patient]: { dob: initialDob },
    },
    [ProfileState.archived]: {
      [ProviderRoleTypes.physician]: { dob: initialDob },
      [ProviderRoleTypes.poc]: { dob: initialDob },
      [ProviderRoleTypes.patient]: { dob: initialDob },
    },
    // This is required for type safety reasons
    [ProfileState.all]: {
      [ProviderRoleTypes.physician]: { dob: initialDob },
      [ProviderRoleTypes.poc]: { dob: initialDob },
      [ProviderRoleTypes.patient]: { dob: initialDob },
    },
  };

  const [extraVariables, setExtraVariables] = useState(initialVariableState);

  const state = useSelector<StoreType, AddUserStateModel>(
    (state) => state.addUserReducer,
  );

  const {
    userData,
    rolesConfig,
    surgerySchedulesSnoozeTime: snoozeTime,
  } = useSelector<StoreType, GlobalStateModel>((state) => state.globalReducer);

  const defaultTabData: Array<ITabsData> = [
    hasPermissions(userData?.role, 'physicianTabTM', rolesConfig) && {
      label: `${t('physicians')} (${physicianCount})`,
      value: ProviderRoleTypes.physician,
    },
    hasPermissions(userData?.role, 'pocTabTM', rolesConfig) && {
      label: `${t('poc')} (${pocCount})`,
      value: ProviderRoleTypes.poc,
    },
    hasPermissions(userData?.role, 'patientTabTM', rolesConfig) && {
      label: `${t('patients')} (${patientCount})`,
      value: ProviderRoleTypes.patient,
    },
  ].filter((tab) => tab !== false) as ITabsData[];

  const archivedTabData: Array<ITabsData> = [
    hasPermissions(userData?.role, 'patientTabTM', rolesConfig) && {
      label: `Archived Patients (${patientCount})`,
      value: ProviderRoleTypes.patient,
    },
  ].filter((tab) => tab !== false) as ITabsData[];

  const [tabsData, setTabsData] = useState(defaultTabData);
  const [showProfileOverlay, setShowProfileOverlay] = useState<boolean>(false);

  useEffect(() => {
    const permissionModule = onCheckPermissions(currentTab);

    if (
      !!permissionModule &&
      hasPermissions(userData?.role, permissionModule, rolesConfig)
    ) {
      setShowProfileOverlay(true);
    } else {
      setShowProfileOverlay(false);
    }
  }, [userData, rolesConfig, currentTab]);

  useEffect(() => {
    setTabsData(isArchivedView ? archivedTabData : defaultTabData);
  }, [physicianCount, patientCount, pocCount]);

  //set next available tab according to user permission
  useEffect(() => {
    if (
      tabsData.length > 0 &&
      !defaultTabData.some((tab) => tab.value === currentTab)
    ) {
      dispatch(
        setCurrentTab({
          selectedTab: tabsData[0].value,
          translation: t,
          dispatch,
          router: route,
        }),
      );
    }
  }, [tabsData]);

  const { updateStatusLoading, isStatusUpdated } = useSelector<
    StoreType,
    UserProfileDetailsStateModel
  >((state) => state.userProfileDetailsReducer);

  const setTeamsConfig = (
    isArchivedView: boolean,
    profileState: ProfileState,
    tabData: Array<ITabsData>,
    providerRoleType: ProviderRoleTypes,
  ) => {
    setIsArchivedView(isArchivedView);
    dispatch(
      setProfileState({
        selectedProfileState: profileState,
        translation: t,
        dispatch,
        router: route,
      }),
    );
    setTabsData(tabData);
    dispatch(
      setCurrentTab({
        selectedTab: providerRoleType,
        translation: t,
        dispatch,
        router: route,
      }),
    );
  };

  useEffect(() => {
    if (searchIsArchive) {
      setTeamsConfig(
        true,
        ProfileState.archived,
        archivedTabData,
        ProviderRoleTypes.patient,
      );
    } else {
      setTeamsConfig(
        false,
        profileState !== ProfileState.archived
          ? profileState
          : ProfileState.active,
        defaultTabData,
        currentTab,
      );
    }
  }, [searchIsArchive]);

  useEffect(() => {
    if (!searchValue) {
      dispatch(
        onGetProvidersCount({
          active_status: isArchivedView ? ProfileState.archived : profileState,
          extraVariables,
          isArchivedView,
        }),
      );
    }
  }, [profileState, searchValue, isArchivedView]);

  useEffect(() => {
    if (state.userState.isUserCreated) {
      modalRef.current?.onCloseModal();
      onCallApi('network-only');
    }
  }, [state.userState.isUserCreated]);

  useEffect(() => {
    onCallApi();
  }, [
    pagination,
    currentTab,
    profileState,
    extraVariables,
    sortObj.sortType,
    sortObj.headerId,
    searchValue,
    isArchivedView,
  ]);

  useEffect(() => {
    if (isStatusUpdated) {
      onCallApi('network-only');
    }
  }, [isStatusUpdated]);

  const onCheckPermissions = (currTab: ProviderRoleTypes) => {
    switch (currTab) {
      case ProviderRoleTypes.patient:
        return 'patientProfileOverlay';
      case ProviderRoleTypes.physician:
        return 'physicianProfileOverlay';
      case ProviderRoleTypes.poc:
        return 'pocProfileOverlay';
      default:
        return '';
    }
  };

  useEffect(() => {
    if(hasPermissions(userData?.role, 'surgerySchedules', rolesConfig)) {
      dispatch(
        currentPendingSurgerySchedule({
          offset: 0,
          limit: 10,
          status: SurgeryScheduleState.pending,
          surgeryDate: dayjs(),
        }),
      );
    }
  }, [userData, rolesConfig]);

  const onCallApi = (fetchPolicy?: FetchPolicy) => {
    switch (currentTab) {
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
              active_status: profileState,
              orderBy: sortObj.headerId,
              sortType: sortObj.sortType,
              search: searchValue,
              ...extraVariables[profileState][ProviderRoleTypes.physician],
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
              active_status: profileState,
              orderBy: sortObj.headerId,
              sortType: sortObj.sortType,
              search: searchValue,
              ...extraVariables[profileState][ProviderRoleTypes.poc],
            },
            fetchPolicy: fetchPolicy,
          }),
        );
        break;

      case ProviderRoleTypes.patient:
        dispatch(
          onGetPatients({
            variables: {
              active_status: isArchivedView
                ? ProfileState.archived
                : profileState,
              limit: pagination.pageSize,
              offset: pagination.pageIndex * pagination.pageSize,
              orderBy: sortObj.headerId,
              sortType: sortObj.sortType,
              search: searchValue,
              ...extraVariables[
                isArchivedView ? ProfileState.archived : profileState
              ][ProviderRoleTypes.patient],
            },
            fetchPolicy,
          }),
        );
        break;

      default:
        break;
    }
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
        router: route,
      }),
    );
    setPagination(initialPaginationState);
  };

  useEffect(() => {
    let filterVariables: any;

    if (
      currentTab === ProviderRoleTypes.physician ||
      currentTab === ProviderRoleTypes.poc
    ) {
      filterVariables = mapFiltersToProviderFilters(
        filterState,
        profileState,
        currentTab,
      );
    } else {
      filterVariables = mapFiltersToPatientFilter(
        filterState,
        profileState,
        currentTab,
      );
    }

    setExtraVariables((prev: any) => ({
      ...prev,
      [profileState]: {
        ...prev[profileState],
        [currentTab]: filterVariables,
      },
    }));
  }, [filterState]);

  const handleApplyFilters = () => {
    dispatch(onApplyFilter({ profileState, currentTab }));
    setPagination(initialPaginationState);
  };

  const handleClearFilters = () => {
    dispatch(onHandleClearFilters({ profileState, currentTab }));
  };

  const handleOnSort = (sortObj: DataTableSort) => {
    dispatch(setSortType({ sortObj }));
    setPagination(initialPaginationState);
  };

  const debouncedDispatch = useCallback(
    debounce((value: string) => {
      if (value?.length >= 3 || !value?.length) {
        setPagination(initialPaginationState);
        dispatch(onSearch({ searchValue: value }));
      }
    }, 500),
    [],
  );

  const handleSearch = (value: string) => {
    dispatch(setSearch({ searchText: value }));
    debouncedDispatch(value);
  };

  const calculateNewPageIndex = (
    currentView: ViewType,
    newView: ViewType,
    currentPageIndex: number,
  ) => {
    const currentPageSize = pageSizes[currentView];
    const newPageSize = pageSizes[newView];
    const totalItems = currentPageIndex * currentPageSize;
    return Math.floor(totalItems / newPageSize);
  };

  const handleViewSwitch = (newView: ViewType) => {
    const newPageIndex = calculateNewPageIndex(
      view,
      newView,
      pagination.pageIndex,
    );
    setPagination((prev) => ({
      ...prev,
      pageIndex: newPageIndex,
      pageSize: pageSizes[newView],
    }));
    dispatch(setView({ view: newView }));
  };

  useEffect(() => {
    if (
      snoozeTime &&
      !isArchivedView &&
      !isModalOpen &&
      surgerySchedulesCount > 0
    ) {
      const timer = setInterval(() => {
        const currentTime = new Date().getTime();
        if (currentTime >= snoozeTime) {
          surgeryScheduleRef.current?.onOpenModal();
          dispatch(clearSurgerySchedulesSnoozeTime());
          clearInterval(timer);
        }
      }, 1000);

      return () => clearInterval(timer);
    }
  }, [snoozeTime, isModalOpen, surgerySchedulesCount, isArchivedView]);

  const handleSnooze = () => {
    const snoozeUntil = new Date().getTime() + SURGERY_SCHEDULES_SNOOZE_TIME;
    dispatch(setSnoozeTime(snoozeUntil));
  };

  useEffect(() => {
    if (
      !isArchivedView &&
      !isModalOpen &&
      snoozeTime === null &&
      surgerySchedulesCount > 0
    ) {
      setTimeout(() => {
        surgeryScheduleRef.current?.onOpenModal();
      }, 3000);
    }
  }, [surgerySchedulesCount, isArchivedView, isModalOpen, snoozeTime]);

  return (
    <>
      <Stack className='bg-tableBackgroundColor h-full space-y-6 p-6 xs:p-2 sm:py-8'>
        <Box className='flex justify-between items-center flex-wrap gap-4'>
          <div className='flex items-center space-x-2 xs:fixed xs:top-4 xs:left-14 xs:z-40'>
            <span className='font-exo2 font-medium text-2xl text-textPrimary-100 xs:text-base xs:font-semibold'>
              {t('teamManagement')}
            </span>
            {!isArchivedView &&
              hasPermissions(userData?.role, 'pendingUsersTM', rolesConfig) && (
                <>
                  <span className='font-exo2 font-[350] text-sm text-textPrimary-100 xs:hidden'>
                    ({capitalizeFirstLetter(profileState?.toLowerCase())})
                  </span>
                  <span className='font-exo2 text-xs font-semibold text-textPrimary-100 sm:hidden'>
                    ({capitalizeFirstLetter(profileState?.charAt(0))})
                  </span>
                  <StatusSelector />
                </>
              )}
          </div>
          {!isArchivedView &&
            hasPermissions(userData?.role, 'addProfile', rolesConfig) && (
              <GradientButton
                className={'xs:hidden mx:block h-16'}
                width='max-w-[8.5rem]'
                onClick={() => {
                  setIsModalOpen(true);
                  modalRef.current?.onOpenModal();
                }}
                label={`+ ${t('addProfile')}`}
              />
            )}
        </Box>
        <Box className='flex justify-between items-center flex-wrap gap-4 xs:justify-center'>
          <div className='xs:w-full'>
            <Tabs
              key={'teams_tabs'}
              tabsData={tabsData}
              onValueChange={handleTabChange}
              defaultValue={currentTab}
              fixedWidth={true}
              tabClassName={isMobile ? tabsData.length : ''}
              customWidth={isArchivedView ? 'w-60' : ''}
            />
          </div>
          <Stack
            direction='row'
            className='gap-4 xs:justify-between'
          >
            <TeamsFilter
              column={column}
              setIsModalOpen={setIsModalOpen}
              profileState={profileState}
              currentTab={currentTab}
              isArchivedView={isArchivedView}
              handleApplyFilters={handleApplyFilters}
              handleClearFilters={handleClearFilters}
              className='xs:hidden'
            />
            <Box className='flex items-center xs:hidden'>
              <Button
                onClick={() => handleViewSwitch(ViewType.table)}
                variant='outlined'
                disabled={isLoading}
                data-state={view === ViewType.table ? 'active' : ''}
                className='border-none hover:border-none data-[state=active]:bg-blue-100/10'
                label={
                  <Image
                    src={
                      view === ViewType.table
                        ? homeIcTableViewActive
                        : homeIcTableViewInactive
                    }
                    alt='homeIcTableView'
                  />
                }
              />
              <Button
                onClick={() => handleViewSwitch(ViewType.grid)}
                variant='outlined'
                disabled={isLoading}
                data-state={view === ViewType.grid ? 'active' : ''}
                className='border-none hover:border-none data-[state=active]:bg-blue-100/10'
                label={
                  <Image
                    src={
                      view === ViewType.grid
                        ? homeIcGridViewActive
                        : homeIcGridViewInactive
                    }
                    alt='homeIcGridView'
                  />
                }
              />
            </Box>
            <SearchField
              placeholder={`${t('search')}`}
              className='rounded-2xl xs:h-10'
              onChange={handleSearch}
              value={searchText}
            />
            <TeamsFilter
              column={column}
              setIsModalOpen={setIsModalOpen}
              profileState={profileState}
              currentTab={currentTab}
              isArchivedView={isArchivedView}
              handleApplyFilters={handleApplyFilters}
              handleClearFilters={handleClearFilters}
              className={'sm:hidden'}
            />
            {isMobile && (
              <GradientButton
                className='h-10 pb-[10px]'
                width='min-w-[40px]'
                onClick={() => {
                  setIsModalOpen(true);
                  modalRef.current?.onOpenModal();
                }}
                label={`+`}
                text='text-3xl'
              />
            )}
          </Stack>
        </Box>
        <Box className='table-container'>
          <div className='table-content'>
            {view === ViewType.table ? (
              <DataTable
                sortObj={sortObj}
                handleOnSort={handleOnSort}
                columns={column ?? []}
                data={tableData[profileState][currentTab].data}
                rowCount={tableData[profileState][currentTab].totalCount}
                pagination={pagination}
                setPagination={setPagination}
                isLoading={isLoading}
                columnVisibility={
                  filterState[profileState]?.[currentTab]?.columnVisibility ??
                  {}
                }
                onRowClick={(row) => {
                  setIsClicked(true);
                  if (showProfileOverlay) {
                    userProfileRef.current?.openModal(
                      currentTab === ProviderRoleTypes.patient
                        ? row?.original?.patientId
                        : row?.original?.providerId,
                      currentTab,
                      profileState === ProfileState.active,
                      isArchivedView,
                    );
                  }
                }}
                isArchivedView={isArchivedView}
                currentTab={currentTab}
              />
            ) : (
              <GridView
                data={tableData[profileState][currentTab].data}
                grid={grid}
                pagination={pagination}
                rowCount={tableData[profileState][currentTab].totalCount}
                setPagination={setPagination}
                isLoading={isLoading}
                onCardClick={(data) => {
                  setIsClicked(true);
                  if (showProfileOverlay) {
                    userProfileRef.current?.openModal(
                      currentTab === ProviderRoleTypes.patient
                        ? data?.patientId
                        : data?.providerId,
                      currentTab,
                      profileState === ProfileState.active,
                      isArchivedView,
                    );
                  }
                }}
                isArchivedView={isArchivedView}
                currentTab={currentTab}
              />
            )}
          </div>
        </Box>
      </Stack>
      <AddUserModal
        ref={modalRef}
        onCloseModal={() => setIsModalOpen(false)}
      />
      <UserProfileDetailsModal
        ref={userProfileRef}
        isClicked={isClicked}
        handleModalOpenState={(val) => {
          setIsClicked(false);
          setIsModalOpen(val);
        }}
      />
      <SurgeryScheduleModal
        ref={surgeryScheduleRef}
        onSnooze={handleSnooze}
        surgerySchedules={surgerySchedules}
        surgerySchedulesCount={surgerySchedulesCount}
      />
      {updateStatusLoading && <Loader />}
      <Listener />
    </>
  );
};

export default TeamsPage;
