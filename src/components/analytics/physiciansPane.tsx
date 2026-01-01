import { useTranslations } from 'next-intl';
import { dropdownArrow, infoYellow } from '../../../public/assets/images';
import Image from 'next/image';
import { useEffect, useState } from 'react';
import { CustomDropdown } from '../customDropdown';
import { StoreType } from '@/lib/redux/store';
import { AnalyticsStateModel } from '@/lib/models/analyticsStateModel';
import { useSelector } from 'react-redux';
import { fetchS3Image } from '@/utils/helpers';
import { useDispatch } from 'react-redux';
import { checkHasWarning, getFilterData } from '@/utils/analyticsUtils';
import {
  onFetchPhysicianStats,
  onSetNewPhysicians,
} from '@/lib/redux/analyticsSlice/analyticsSlice';
import { Option } from '@/lib/models/customDropdown';

export const PhysiciansPane = () => {
  const t = useTranslations();
  const [isOpen, setIsOpen] = useState(false);
  const [inFocus, setInFocus] = useState(false);
  const {
    selectedPhysicians,
    physicians,
    isLoading,
    filter,
    newSelectedPhysicians,
  } = useSelector<StoreType, AnalyticsStateModel>(
    (state) => state.analyticsReducer,
  );
  const count = newSelectedPhysicians.length;
  const [physiciansList, setPhysiciansList] = useState<Option[]>([]);
  const [offset, setOffset] = useState(0);
  const [search, setSearch] = useState('');
  const [selectedPhysiciansList, setSelectedPhysiciansList] = useState<
    Option[]
  >([]);
  const dispatch = useDispatch();

  useEffect(() => {
    getPhysicians();
    getSelectedPhysicians();
  }, [physicians, selectedPhysicians]);

  const getPhysiciansList = (searchVal: string, isDropdown = false) => {
    setSearch(searchVal);
    dispatch(
      onFetchPhysicianStats({
        offset: offset * 10,
        ...getFilterData(filter),
        search: searchVal,
        isDropdown,
      }),
    );
  };

  useEffect(() => {
    getPhysiciansList(search, true);
  }, [offset, filter]);

  const getPhysicians = async () => {
    const res = await Promise.all(
      physicians.map(async (ele) => {
        const { fullName, physicianId, profileImage: profile } = ele || {};
        let profileImage = '';
        if (profile) {
          profileImage = await fetchS3Image(profile ?? '', 'PROVIDER');
        }
        const hasWarning = checkHasWarning(ele);

        return {
          id: physicianId,
          label: fullName,
          icon: profileImage,
          hasWarning,
        };
      }),
    );

    setPhysiciansList(res);
  };

  const getSelectedPhysicians = async () => {
    const res = await Promise.all(
      newSelectedPhysicians.map(async (ele) => {
        let profileImage = ele.icon;

        if (
          ele?.icon &&
          !ele?.icon.includes(process.env.NEXT_PUBLIC_ADMIN_S3_BUCKET ?? '')
        ) {
          profileImage = await fetchS3Image(ele?.icon ?? '', 'PROVIDER');
        }

        return {
          id: ele?.id,
          label: ele?.label,
          icon: profileImage,
          hasWarning: ele.hasWarning,
        };
      }),
    );

    setSelectedPhysiciansList(res);
  };

  const renderInfo = (infoMsg: string, marginLeft = 'mx:ml-[34px] ml-0') => {
    return (
      <div className={`flex items-center mt-2 mx:mt-0 ${marginLeft}`}>
        <Image
          src={infoYellow}
          alt='infoYellow'
        />
        <span className='font-exo2 font-normal text-xs text-textPrimary-100/70 ml-2'>
          {infoMsg}
        </span>
      </div>
    );
  };

  return (
    <div
      className={`p-4 ${inFocus ? 'bg-blue-100/10' : 'bg-white'} border-solid border-[1px] border-borderColor rounded-2xl flex flex-col`}
      onFocus={() => setInFocus(true)}
      onBlur={() => setInFocus(false)}
    >
      <div className='flex items-center justify-between'>
        <div className='flex mx:flex-row mx:items-center flex-col items-start'>
          <div className='flex items-center'>
            <span className='font-exo2 font-normal text-base text-textPrimary-100'>
              {t('physicians')}
            </span>
            <span className='ml-5 font-exo2 font-normal text-base text-textPrimary-100'>
              {count > 0
                ? `${count} ${t('selected').toLowerCase()}`
                : t('noPhysiciansSelected')}
            </span>
          </div>
          {renderInfo(t('noDataAvailableHighlighted'))}
          {renderInfo(t('upTwoPhysicians'), 'mx:ml-6 ml-0')}
        </div>
        <Image
          src={dropdownArrow}
          alt='dropdownArrow'
          className={`transform ${isOpen ? 'rotate-180' : 'rotate-0'} cursor-pointer`}
          onClick={() => setIsOpen(!isOpen)}
        />
      </div>
      {isOpen && (
        <div className='mt-[38px] flex'>
          <CustomDropdown
            placeholder={t('selectPhysicians')}
            options={physiciansList}
            onSelectOption={(value: Option[]) => {
              dispatch(onSetNewPhysicians(value));
            }}
            onSearch={getPhysiciansList}
            defaultValues={selectedPhysiciansList}
            borderRadius='rounded-[36px]'
            height='min-h-[33px] max-h-[120px] py-2 overflow-auto'
            width='min-w-[200px]'
            valueFontSize='text-sm xs:text-[0.8rem]'
            paddingHorizontal='px-2'
            chipsBottomSpace={selectedPhysiciansList.length > 6 ? 'mb-1' : ''}
            hasClose
            multiselect
            disableOptions={
              filter.dailyPatientStats.length > 1 &&
              newSelectedPhysicians.length === 2
            }
            hasSearch
            searchPlaceholder={t('searchPhysician')}
            hasIcon
            onLoadMoreData={() => setOffset((prev) => prev + 1)}
            paginationLoading={isLoading}
            placeholderColor='text-textPrimary-100/50'
            arrowSize='sm:h-3 sm:w-3 h-[14px] w-[14px]'
            closeSize='sm:h-6 sm:w-6 h-5 w-5'
          />
        </div>
      )}
    </div>
  );
};
