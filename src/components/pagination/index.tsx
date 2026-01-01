import {
  Pagination as MuiPagination,
  PaginationItem,
  useMediaQuery,
} from '@mui/material';
import { PaginationState } from '@tanstack/react-table';
import { Dispatch, SetStateAction } from 'react';
import { ArchivedButton } from '../teams/archivedButton';
import { ProviderRoleTypes } from '@/utils/enums';
import { useSelector } from 'react-redux';
import { StoreType } from '@/lib/redux/store';
import { GlobalStateModel } from '@/lib/models/globalStateModel';
import { hasPermissions } from '@/utils/helpers';

interface PaginationComponentProps {
  pagination: PaginationState;
  rowCount: number;
  setPagination: Dispatch<SetStateAction<PaginationState>>;
  pageCount: number;
  isArchivedView?: boolean;
  currentTab?: ProviderRoleTypes;
}

export const Pagination: React.FC<PaginationComponentProps> = ({
  pagination,
  rowCount,
  setPagination,
  pageCount,
  isArchivedView,
  currentTab,
}) => {
  const paginationBreakpoint = useMediaQuery('(max-width:1080px)');

  const { userData, rolesConfig } = useSelector<StoreType, GlobalStateModel>(
    (state) => state.globalReducer,
  );

  return (
    <div className='flex flex-wrap gap-4 relative items-center w-full justify-center min-h-9 my-6 xs:flex-col'>
      {pageCount > 0 && (
        <div className='md:absolute left-6 font-exo2 text-lg xs:text-sm text-textPrimary-100'>
          View{' '}
          {rowCount <= (pagination.pageIndex + 1) * pagination.pageSize
            ? rowCount
            : (pagination.pageIndex + 1) * pagination.pageSize}
          {
            <span className='font-exo2 text-lg xs:text-sm font-base text-textSecondary-100'>
              /{rowCount}
            </span>
          }
        </div>
      )}
      {pageCount > 1 && (
        <MuiPagination
          variant='outlined'
          color='primary'
          showFirstButton
          showLastButton
          page={pagination.pageIndex + 1}
          boundaryCount={paginationBreakpoint ? 0 : 1}
          siblingCount={paginationBreakpoint ? 0 : 1}
          renderItem={(params) => (
            <PaginationItem
              {...params}
              data-state={params.selected ? 'active' : ''}
              className='m-0 border-none font-exo2 text-lg xs:text-sm font-normal w-10 h-10 rounded-full text-textPrimary-100
                        data-[state=active]:bg-blue-100/10 data-[state=active]:border-solid
                        data-[state=active]:border-1 data-[state=active]:border-blue-100
                        data-[state=active]:text-blue-100'
            />
          )}
          onChange={(_, page) => {
            setPagination((prev: PaginationState) => ({
              ...prev,
              pageIndex: page - 1,
            }));
          }}
          count={pageCount}
        />
      )}
      {!isArchivedView &&
      hasPermissions(userData?.role, 'archivedUsersTM', rolesConfig) &&
      currentTab &&
      currentTab === ProviderRoleTypes.patient ? (
        <div className='md:absolute right-0 top-0'>
          <ArchivedButton />
        </div>
      ) : null}
    </div>
  );
};
