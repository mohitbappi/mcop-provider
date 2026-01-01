import { CustomDropdown } from '@/components/customDropdown';
import { Option } from '@/lib/models/customDropdown';
import { DynamicSelectProps, FilterSliceModel } from '@/lib/models/filter';
import { onFetchPhysicians } from '@/lib/redux/addUserSlice/addUserSlice';
import { onRerender } from '@/lib/redux/filterSlice/filterSlice';
import { StoreType } from '@/lib/redux/store';
import { useTranslations } from 'next-intl';
import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { useSelector } from 'react-redux';

export const DynamicSelect = ({
  keyProp,
  onChange,
  selectedValues,
  label,
  placeholder,
}: DynamicSelectProps) => {
  const t = useTranslations();
  const dispatch = useDispatch();
  const {
    rerender,
    selectFieldState: {
      physicians,
      totalCount,
      paginationLoading,
      offset,
      searchVal,
    },
  } = useSelector<StoreType, FilterSliceModel>((state) => state.filterReducer);

  useEffect(() => {
    onGetPhysicians();
  }, []);

  const onGetPhysicians = () => {
    dispatch(onFetchPhysicians({ offset: 0, limit: 10, isTeamsFilter: true }));
  };

  const onGetMorePhysicians = () => {
    if (physicians.length < totalCount && !paginationLoading) {
      dispatch(
        onFetchPhysicians({
          offset: offset + 10,
          limit: 10,
          search: searchVal,
          isTeamsFilter: true,
        }),
      );
    }
  };

  useEffect(() => {
    if (!rerender) {
      dispatch(onRerender(true));
    }
  }, [rerender]);

  const onSearchPhysicians = (val: string) => {
    dispatch(
      onFetchPhysicians({
        offset: 0,
        limit: 10,
        search: val,
        isTeamsFilter: true,
      }),
    );
  };

  return (
    <div
      className='pl-8 py-5 space-y-3 border-b border-r-0 border-t-0 border-l-0 border-solid border-borderColor'
      key={keyProp}
    >
      <span className='font-exo2 text-base font-medium text-textPrimary-100'>
        {t(label)}
      </span>
      <div className='flex flex-col m-0'>
        {rerender && (
          <CustomDropdown
            options={physicians}
            onSelectOption={(value: Option[]) => {
              onChange(value);
            }}
            defaultValues={(selectedValues as Option[]) ?? []}
            hasIcon
            hasSearch
            placeholder={t(placeholder)}
            multiselect
            onLoadMoreData={onGetMorePhysicians}
            onSearch={onSearchPhysicians}
            paginationLoading={paginationLoading}
            placeholderColor='text-textPrimary-100/50'
            height='min-h-[48px] max-h-[120px] py-2 overflow-auto'
            width='min-w-[200px]'
            chipsBottomSpace='mb-1'
            searchPlaceholder={t(placeholder)}
            label={t(placeholder)}
          />
        )}
      </div>
    </div>
  );
};
