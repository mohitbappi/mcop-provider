'use client';
import {
  ColumnDef,
  flexRender,
  getCoreRowModel,
  getPaginationRowModel,
  useReactTable,
} from '@tanstack/react-table';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import { useState } from 'react';
import { Stack, TableContainer } from '@mui/material';
import { DataTableProps } from '@/lib/models/dataTable';
import { Checkbox } from '@/components/checkbox';
import TableLoading from '@/components/loading/TableLoading';
import Image from 'next/image';
import { sortArrow, tableEmptyState } from '../../../public/assets/images';
import { SortType } from '@/utils/enums';
import { Pagination } from '@/components/pagination';
import { useTranslations } from 'next-intl';
import { useIsMobile, useIsTablet } from '@/lib/appHooks/useIsMobile';

export const DataTable = <TData, TValue>({
  columns,
  data,
  rowCount,
  pagination,
  setPagination,
  onRowClick,
  isLoading,
  showSelectColumn,
  columnVisibility,
  setColumnVisibility,
  sortObj,
  handleOnSort,
  isArchivedView,
  currentTab,
  className = 'border md:px-10 px-10 sm:px-4 xs:px-1',
  onTapCheckbox,
  disableRows = false,
  disableSelectAll = false,
}: DataTableProps<TData, TValue>) => {
  const [rowSelection, setRowSelection] = useState({});
  const t = useTranslations();
  const { isMobile } = useIsMobile();
  const { isTablet } = useIsTablet();

  const selectColumn: ColumnDef<TData, TValue> = {
    id: 'select',
    size: 1,
    header: ({ table }) => {
      const isChecked =
        table.getIsAllPageRowsSelected() ||
        (table.getIsSomePageRowsSelected() && false);

      return (
        <Checkbox
          disabled={disableSelectAll && !isChecked}
          checked={isChecked}
          onChange={(_, checked) => {
            if (!disableSelectAll || !checked) {
              table.toggleAllPageRowsSelected(checked);
              onTapCheckbox?.(data, checked);
            }
          }}
        />
      );
    },
    cell: ({ row }) => (
      <Checkbox
        disabled={disableRows && !row.getIsSelected()}
        checked={row.getIsSelected()}
        onChange={(_, checked) => {
          if (!disableRows || !checked) {
            row.toggleSelected(checked);
            onTapCheckbox?.([row.original], checked);
          }
        }}
        disabledOpacity='opacity-100'
      />
    ),
    enableSorting: false,
    enableHiding: false,
  };

  const postColumns = showSelectColumn ? [selectColumn, ...columns] : columns;

  const { getHeaderGroups, getRowModel, getPageCount } = useReactTable({
    data,
    columns: postColumns,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    manualPagination: true,
    onRowSelectionChange: setRowSelection,
    getRowId: (originalRow: any) => originalRow?.physicianId,
    rowCount,
    state: {
      pagination,
      rowSelection,
      columnVisibility,
    },
    onColumnVisibilityChange: setColumnVisibility,
    onPaginationChange: setPagination,
  });

  const handleColumnClick = (headerId: string, enableSorting = false) => {
    let newSortType: SortType | undefined;
    if (sortObj?.headerId === headerId) {
      if (sortObj.sortType === SortType.asc) {
        newSortType = SortType.desc;
      } else if (sortObj.sortType === SortType.desc) {
        newSortType = undefined;
      } else {
        newSortType = SortType.asc;
      }
    } else {
      newSortType = SortType.asc;
    }

    if (enableSorting) {
      handleOnSort?.({ sortType: newSortType, headerId });
    }
  };

  return (
    <Stack className={'rounded-2xl h-full flex flex-col'}>
      <div
        className={`bg-white rounded-2xl border-solid border-borderColor flex-grow overflow-hidden md:py-6 py-4 ${className}`}
      >
        {isLoading ? (
          <div className='flex justify-center items-center h-full'>
            <TableLoading
              rowCount={8}
              colCount={7}
            />
          </div>
        ) : (
          <>
            <TableContainer className='overflow-y-auto'>
              <Table stickyHeader>
                <TableHead>
                  {getHeaderGroups().map((headerGroup) => (
                    <TableRow key={headerGroup.id}>
                      {headerGroup.headers.map((header) => (
                        <TableCell
                          key={header.id}
                          sx={{
                            width:
                              isMobile || isTablet
                                ? 'max-content'
                                : header.getSize(),
                          }}
                          className={
                            'font-exo2 text-textPrimary-100 xs:h-[3rem] sm:border-none text-base xs:text-[12px] font-bold py-0 px-2 cursor-pointer'
                          }
                          onClick={() =>
                            handleColumnClick(
                              header.id,
                              header.column.columnDef?.enableSorting,
                            )
                          }
                        >
                          {header.isPlaceholder ? null : (
                            <div className='flex items-center'>
                              {flexRender(
                                header.column.columnDef.header,
                                header.getContext(),
                              )}
                              {header.column.columnDef?.enableSorting && (
                                <div className='flex flex-col ml-2'>
                                  <Image
                                    className={`h-2 w-2 ${
                                      sortObj?.headerId === header.id &&
                                      sortObj.sortType === SortType.asc
                                        ? ''
                                        : sortObj?.headerId === header.id &&
                                            sortObj.sortType === SortType.desc
                                          ? 'opacity-20'
                                          : 'opacity-100'
                                    }`}
                                    src={sortArrow}
                                    alt='homeIcSingleArrow'
                                  />
                                  <Image
                                    className={`h-2 w-2 ${
                                      sortObj?.headerId === header.id &&
                                      sortObj.sortType === SortType.desc
                                        ? ''
                                        : sortObj?.headerId === header.id &&
                                            sortObj.sortType === SortType.asc
                                          ? 'opacity-20'
                                          : 'opacity-100'
                                    } rotate-180`}
                                    src={sortArrow}
                                    alt='homeIcSingleArrow'
                                  />
                                </div>
                              )}
                            </div>
                          )}
                        </TableCell>
                      ))}
                    </TableRow>
                  ))}
                </TableHead>
                <TableBody>
                  {getRowModel()?.rows?.map((row, ind) => (
                    <>
                      <TableRow
                        className={`${ind === 0 ? '' : 'h-0.5'} hidden mx:block`}
                      />
                      <TableRow
                        style={{
                          cursor: onRowClick ? 'pointer' : 'default',
                          marginBottom: 10,
                        }}
                        key={row.id}
                        className={`${
                          disableRows && !row.getIsSelected()
                            ? 'opacity-40'
                            : `${
                                row.getIsSelected()
                                  ? 'bg-blue-100/10'
                                  : 'hover:bg-backgroundColor'
                              }`
                        }`}
                        onClick={() =>
                          !disableRows ? onRowClick?.(row) : null
                        }
                        data-state={row.getIsSelected() && 'selected'}
                      >
                        {row.getVisibleCells().map((cell, ind) => (
                          <TableCell
                            key={cell.id}
                            className={`font-exo2 text-base font-normal border-none text-textPrimary-100 py-4 xs:py-2 xs:px-[2px] px-2 ${
                              ind === 0 && 'rounded-tl-lg rounded-bl-lg'
                            } ${
                              ind === row.getVisibleCells().length - 1 &&
                              'rounded-tr-lg rounded-br-lg'
                            }`}
                          >
                            {flexRender(
                              cell.column.columnDef.cell,
                              cell.getContext(),
                            )}
                          </TableCell>
                        ))}
                      </TableRow>
                    </>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
            {!getRowModel()?.rows?.length && (
              <div className='h-full w-full flex-1 my-[40px] flex flex-col justify-center items-center'>
                <Image
                  src={tableEmptyState}
                  alt='tableEmptyState'
                />
                <span className='mt-10 font-exo2 font-semibold text-textPrimary-100 text-sm'>
                  {t('noListingsFound')}
                </span>
                <span className='mt-2.5 font-exo2 font-normal text-textSecondary-100 text-base w-[263px] text-center'>
                  {t('tryChangingSelection')}
                </span>
              </div>
            )}
          </>
        )}
      </div>
      <Pagination
        pagination={pagination}
        rowCount={rowCount}
        setPagination={setPagination}
        pageCount={getPageCount()}
        isArchivedView={isArchivedView}
        currentTab={currentTab}
      />
    </Stack>
  );
};
