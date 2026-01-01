'use client';

import { DataCard } from '@/components/dataCard';
import { GridViewProps } from '@/lib/models/gridView';
import { Pagination } from '@/components/pagination';
import { SkeletonCard } from '../common/skeletonCard';

const getPageCount = (rowCount: number, pageSize: number): number => {
  return Math.ceil(rowCount / pageSize);
};

export const GridView = ({
  data,
  grid,
  pagination,
  setPagination,
  rowCount,
  isLoading,
  onCardClick,
  isArchivedView,
  currentTab,
}: GridViewProps) => {
  return (
    <div className={'rounded-2xl h-full flex flex-col'}>
      <div className='grid gap-6 grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3'>
        {isLoading
          ? Array.from({ length: 9 }).map((_, index) => (
              <SkeletonCard key={index} />
            ))
          : data.map((item, index) => (
              <DataCard
                onClick={onCardClick}
                key={index}
                data={item}
                grid={grid ?? {}}
              />
            ))}
      </div>
      {!isLoading && (
        <Pagination
          pagination={pagination}
          rowCount={rowCount}
          setPagination={setPagination}
          pageCount={getPageCount(rowCount, pagination.pageSize)}
          isArchivedView={isArchivedView}
          currentTab={currentTab}
        />
      )}
    </div>
  );
};
