import { Button } from '@/components/button';
import { teamsFilterConfig } from '@/components/filter/filterConfig';
import { ModalComponent } from '@/components/modal';
import { ModalRefProps } from '@/lib/models/modalComponent';
import Image from 'next/image';
import { SyntheticEvent, useEffect, useRef, useState } from 'react';
import {
  homeIcFilter,
  homeIcFilterActive,
} from '../../../public/assets/images';

import { FilterPane } from '@/components/filter/filterPane';
import { Tabs } from '@/components/tabs';
import { useIsMobile } from '@/lib/appHooks/useIsMobile';
import { ValuesType } from '@/lib/models/dropdown';
import { FilterSliceModel, TeamsFilterProps } from '@/lib/models/filter';
import {
  clearTrackedState,
  initialiseTrackedState,
  onHandleCheckboxChange,
  onHandleColumnSelect,
  onHandleDatePickerChange,
  onHandleSelectChange,
  onHandleSliderChange,
} from '@/lib/redux/filterSlice/filterSlice';
import { StoreType } from '@/lib/redux/store';
import { FilterTab } from '@/utils/enums';
import { countAppliedFilters, initialState } from '@/utils/filterUtils';
import { Divider } from '@mui/material';
import { useTranslations } from 'next-intl';
import { useDispatch, useSelector } from 'react-redux';

export const TeamsFilter = ({
  handleApplyFilters,
  handleClearFilters,
  currentTab,
  column,
  profileState,
  isArchivedView,
  setIsModalOpen,
  className,
}: TeamsFilterProps) => {
  const { filterState, trackedState, countTrack } = useSelector<
    StoreType,
    FilterSliceModel
  >((state) => state.filterReducer);
  const [isOpen, setIsOpen] = useState(false);
  const dispatch = useDispatch();

  const { isMobile } = useIsMobile();
  const modalRef = useRef<ModalRefProps>(null);
  const t = useTranslations();
  const [selectedTab, setSelectedTab] = useState(FilterTab.leftPane);

  useEffect(() => {
    if (isOpen) {
      dispatch(
        initialiseTrackedState({
          storedState: filterState[profileState]?.[currentTab] ?? {},
          profileState,
          currentTab,
        }),
      );
      modalRef.current?.onOpenModal();
    }
  }, [isOpen]);

  const handleOpenModal = () => {
    setIsOpen(true);
    setIsModalOpen?.(true);
  };

  const handleClearAll = () => {
    handleClearFilters();
  };

  const handleCheckboxChange =
    (key: string) => (event: React.ChangeEvent<HTMLInputElement>) => {
      dispatch(
        onHandleCheckboxChange({
          event,
          key,
          profileState,
          currentTab,
        }),
      );
    };

  const handleSliderChange = (key: any) => (_: any, newValue: any) => {
    dispatch(onHandleSliderChange({ key, newValue, profileState, currentTab }));
  };

  const handleColumnSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    dispatch(onHandleColumnSelect({ event, profileState, currentTab }));
  };

  const handleDateRangePickerChange = (key: string) => (date: object) => {
    dispatch(onHandleDatePickerChange({ key, date, profileState, currentTab }));
  };

  const onPressedPrimaryButton = () => {
    handleApplyFilters();
    modalRef.current?.onCloseModal();
  };

  const handleSelectChange = (fieldName: string) => (value: ValuesType) => {
    dispatch(
      onHandleSelectChange({ fieldName, value, profileState, currentTab }),
    );
  };

  const handleTabChange = (
    _: SyntheticEvent<Element, Event>,
    newValue: any,
  ) => {
    setSelectedTab(newValue);
  };

  const handleOnClose = () => {
    dispatch(clearTrackedState({ profileState, currentTab }));
    setIsOpen(false);
    setIsModalOpen?.(false);
  };

  const trackCounter = countAppliedFilters(
    trackedState,
    initialState?.filterState?.[profileState]?.[currentTab],
  );

  const checkIsColumnVisibilityChanged = (): boolean => {
    const initialColumnVisibility =
      initialState.filterState[profileState]?.[currentTab]?.columnVisibility;
    const currentColumnVisibility = trackedState.columnVisibility;

    return (
      JSON.stringify(initialColumnVisibility) !==
      JSON.stringify(currentColumnVisibility)
    );
  };

  const isColumnVisibilityChanged: boolean = checkIsColumnVisibilityChanged();

  const clearAllDisabledState =
    trackCounter === 0 &&
    !isColumnVisibilityChanged &&
    countTrack[profileState][currentTab] === 0;

  return (
    <div className={`${className}`}>
      <Button
        onClick={handleOpenModal}
        variant='outlined'
        data-state={countTrack[profileState][currentTab] > 0 ? 'active' : ''}
        className='py-4 px-4 rounded-lg xs:h-10 xs:w-10'
        startIcon={
          <div className='relative flex'>
            <Image
              src={
                countTrack[profileState][currentTab] > 0
                  ? homeIcFilterActive
                  : homeIcFilter
              }
              alt='homeIcFilter'
              className={'xs:mr-[-10px] xs:ml-0'}
            />
            {countTrack[profileState][currentTab] > 0 && (
              <span
                className={`absolute -top-2 -right-2
                              font-exo2 text-xs font-bold text-blue-100
                              h-4 w-4 rounded-full bg-white`}
              >
                {countTrack[profileState][currentTab]}
              </span>
            )}
          </div>
        }
        label={isMobile ? '' : t('filters')}
      />
      {isOpen && (
        <ModalComponent
          ref={modalRef}
          title={t('filters')}
          width='w-[883px]'
          onClose={handleOnClose}
          horizontalPadding='px-0'
          verticalPadding='py-0'
          primaryButtonLabel='Apply filters'
          onPressedPrimaryButton={onPressedPrimaryButton}
          secondaryButtonLabel='Clear all'
          onPressedSecondaryButton={handleClearAll}
          primaryButtonWidth={`${isMobile ? 'w-[144px]' : ''}`}
          secondaryButtonWidth={`${isMobile ? 'w-[144px]' : ''}`}
          primaryButtonHeight={`${isMobile ? 'h-10' : ''}`}
          secondaryButtonHeight={`${isMobile ? 'h-10' : ''}`}
          primaryButtonLoading={false}
          secondaryButtonDisabled={clearAllDisabledState}
        >
          <div className='flex flex-col w-full'>
            {isMobile ? (
              <div className='mt-4'>
                <Tabs
                  key={'filters_view'}
                  tabsData={[
                    { label: t('dataFilters'), value: FilterTab.leftPane },
                    { label: t('activeColumns'), value: FilterTab.rightPane },
                  ]}
                  onValueChange={handleTabChange}
                  defaultValue={selectedTab}
                  tabClassName={'w-1/2'}
                />
              </div>
            ) : (
              <div className='flex mb-[98px]'>
                <FilterPane
                  paneItems={
                    teamsFilterConfig(isArchivedView, trackedState)[currentTab]
                      .leftPane
                  }
                  currentTab={currentTab}
                  profileState={profileState}
                  trackedState={trackedState}
                  column={column}
                  handleCheckboxChange={handleCheckboxChange}
                  handleSelectChange={handleSelectChange}
                  handleColumnSelect={handleColumnSelect}
                  handleSliderChange={handleSliderChange}
                  handleDateRangePickerChange={handleDateRangePickerChange}
                  isArchivedView={isArchivedView}
                />
                <Divider
                  orientation='vertical'
                  variant='fullWidth'
                  flexItem
                />
                <FilterPane
                  paneItems={
                    teamsFilterConfig(isArchivedView, trackedState)[currentTab]
                      .rightPane
                  }
                  currentTab={currentTab}
                  profileState={profileState}
                  trackedState={trackedState}
                  column={column}
                  handleCheckboxChange={handleCheckboxChange}
                  handleSelectChange={handleSelectChange}
                  handleColumnSelect={handleColumnSelect}
                  handleSliderChange={handleSliderChange}
                  handleDateRangePickerChange={handleDateRangePickerChange}
                  isArchivedView={isArchivedView}
                />
              </div>
            )}
            {isMobile && (
              <div className='flex mb-[98px]'>
                {selectedTab === FilterTab.leftPane && (
                  <FilterPane
                    paneItems={
                      teamsFilterConfig(isArchivedView, trackedState)[
                        currentTab
                      ].leftPane
                    }
                    currentTab={currentTab}
                    profileState={profileState}
                    trackedState={trackedState}
                    column={column}
                    handleCheckboxChange={handleCheckboxChange}
                    handleSelectChange={handleSelectChange}
                    handleColumnSelect={handleColumnSelect}
                    handleSliderChange={handleSliderChange}
                    handleDateRangePickerChange={handleDateRangePickerChange}
                    isArchivedView={isArchivedView}
                  />
                )}
                {selectedTab === FilterTab.rightPane && (
                  <FilterPane
                    paneItems={
                      teamsFilterConfig(isArchivedView, trackedState)[
                        currentTab
                      ].rightPane
                    }
                    currentTab={currentTab}
                    profileState={profileState}
                    trackedState={trackedState}
                    column={column}
                    handleCheckboxChange={handleCheckboxChange}
                    handleSelectChange={handleSelectChange}
                    handleColumnSelect={handleColumnSelect}
                    handleSliderChange={handleSliderChange}
                    handleDateRangePickerChange={handleDateRangePickerChange}
                    isArchivedView={isArchivedView}
                  />
                )}
              </div>
            )}
          </div>
        </ModalComponent>
      )}
    </div>
  );
};
