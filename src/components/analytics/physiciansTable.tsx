import { useTranslations } from 'next-intl';
import Image from 'next/image';
import { infoYellow } from '../../../public/assets/images';
import { SearchField } from '../searchField';
import { debounce } from 'lodash';
import { DataTable } from '../dataTable';
import { physicianColumns } from './columns';
import { useSelector } from 'react-redux';
import { StoreType } from '@/lib/redux/store';
import { AnalyticsStateModel } from '@/lib/models/analyticsStateModel';
import { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { checkHasWarning, getFilterData } from '@/utils/analyticsUtils';
import {
  onFetchPhysicianStats,
  onHandleSearch,
  onSelectPhysicians,
  onSetSortType,
} from '@/lib/redux/analyticsSlice/analyticsSlice';
import { PaginationState } from '@tanstack/react-table';
import { DataTableSort } from '@/lib/models/dataTable';

export const PhysiciansTable = () => {
  const t = useTranslations();
  const {
    isLoading,
    physicians,
    filter,
    selectedPhysicians,
    appliedFilters,
    searchVal,
    totalCount,
    sortObj,
  } = useSelector<StoreType, AnalyticsStateModel>(
    (state) => state.analyticsReducer,
  );
  const dispatch = useDispatch();
  const [offset, setOffset] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10,
  });

  useEffect(() => {
    dispatch(
      onFetchPhysicianStats({
        offset: offset.pageIndex * offset.pageSize,
        ...getFilterData(appliedFilters),
        search: searchVal,
        sortType: sortObj.sortType,
        orderBy: sortObj.headerId,
      }),
    );
  }, [appliedFilters, offset.pageIndex, sortObj]);

  const handleOnSort = (sortObj: DataTableSort) => {
    if (sortObj.headerId !== 'select') {
      dispatch(onSetSortType({ sortObj }));
      if (offset.pageIndex !== 0) {
        setOffset({ ...offset, pageIndex: 0 });
      }
    }
  };

  return (
    <div className='bg-white border-solid border-[1px] border-borderColor rounded-2xl flex flex-col'>
      <div className='flex xs:flex-col items-center xs:items-start justify-between pl-8 mx:pr-[70px] pr-4 py-2 border-borderColor border-solid border-b-[1px] border-t-0 border-l-0 border-r-0'>
        <span className='font-exo2 font-normal text-base text-textPrimary-100'>
          {selectedPhysicians.length > 0
            ? `${selectedPhysicians.length} ${selectedPhysicians.length > 1 ? t('physiciansSelected') : t('physicianSelected')}`
            : t('selectPhysiciansCompare')}
        </span>
        <div className='flex items-center ml-7 xs:ml-0 xs:my-2'>
          <Image
            src={infoYellow}
            alt='infoYellow'
          />
          <span className='font-exo2 font-normal text-xs text-textPrimary-100/70 ml-2'>
            {t('upTwoPhysicians')}
          </span>
        </div>
        <SearchField
          onChange={debounce((val) => {
            dispatch(
              onFetchPhysicianStats({
                offset: offset.pageIndex,
                search: val,
                ...getFilterData(filter),
              }),
            );
            dispatch(onHandleSearch(val));
          }, 300)}
          placeholder={`${t('searchByName')}`}
          className='rounded-2xl h-10 w-full'
        />
      </div>
      <DataTable
        className='border-0 px-4'
        showSelectColumn
        sortObj={sortObj}
        handleOnSort={handleOnSort}
        disableRows={
          filter.dailyPatientStats.length > 1 && selectedPhysicians.length === 2
        }
        disableSelectAll={filter.dailyPatientStats.length > 1}
        columns={physicianColumns(t) ?? []}
        data={physicians}
        rowCount={totalCount}
        pagination={offset}
        setPagination={setOffset}
        isLoading={isLoading}
        onTapCheckbox={(data, checked) => {
          dispatch(
            onSelectPhysicians({
              data: data.map((e) => ({
                id: e.physicianId,
                label: e.fullName,
                icon: e.profileImage,
                hasWarning: checkHasWarning(e),
              })),
              isAdd: checked,
              all: data.length > 1,
            }),
          );
        }}
      />
    </div>
  );
};
