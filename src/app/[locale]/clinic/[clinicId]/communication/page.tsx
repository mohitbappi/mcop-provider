'use client';

import { ChatView } from '@/components/communication/chatView';
import { EmptyView } from '@/components/communication/emptyView';
import { PatientListing } from '@/components/communication/patientListing';
import { Loader } from '@/components/loader';
import { PopupMenu } from '@/components/popupMenu';
import { SearchField } from '@/components/searchField';
import { useIsMobile, useIsTablet } from '@/lib/appHooks/useIsMobile';
import { CommunicationStateModel } from '@/lib/models/communicationStateModel';
import {
  onChangeUnreadCount,
  onFetchChatThreadDetails,
  onFetchPatientsForCommunication,
  onSetSelectedPatient,
} from '@/lib/redux/communicationReducer/communicationSlice';
import { StoreType } from '@/lib/redux/store';
import { filterOptions } from '@/utils/communicationUtils';
import { ProfileState } from '@/utils/enums';
import { CircularProgress } from '@mui/material';
import { debounce } from 'lodash';
import { useTranslations } from 'next-intl';
import Image from 'next/image';
import { useRouter, useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { filter, noActiveChat } from '../../../../../../public/assets/images';

const CommunicationPage = () => {
  const t = useTranslations();
  const { isMobile } = useIsMobile();
  const { isTablet } = useIsTablet();
  const dispatch = useDispatch();
  const {
    isLoading,
    patients,
    paginationLoading,
    searchVal,
    offset,
    limit,
    patientData: selectedPatient,
    patientLoading,
    chatHistory,
    chatLoading,
  } = useSelector<StoreType, CommunicationStateModel>(
    (state) => state.communicationReducer,
  );
  const [status, setStatus] = useState(ProfileState.all.toString());
  const search = useSearchParams();
  const router = useRouter();
  const patientId = search.get('patient_id');

  useEffect(() => {
    dispatch(
      onFetchPatientsForCommunication({
        offset: 0,
        limit: 15,
        status: status,
        search: searchVal,
      }),
    );
  }, [status]);

  useEffect(() => {
    if (patientId) {
      dispatch(onFetchChatThreadDetails(patientId));
      dispatch(onChangeUnreadCount(patientId));
    } else {
      dispatch(onSetSelectedPatient(null));
    }
  }, [patientId]);

  const onSearchPatient = (val: string) => {
    dispatch(
      onFetchPatientsForCommunication({
        offset: 0,
        limit: 15,
        status: status,
        search: val,
      }),
    );
  };

  const onLoadMoreData = () => {
    if (limit === 15) {
      dispatch(
        onFetchPatientsForCommunication({
          offset: offset + 15,
          limit: 15,
          status: status,
          search: searchVal,
        }),
      );
    }
  };

  const renderChatUI = () => {
    return (
      <div className='flex lg:fixed lg:top-0 md:fixed md:top-0 mx:fixed mx:top-0 sm:fixed sm:top-0 z-10 w-full h-full'>
        <div
          className={`flex flex-col xs:shadow-none shadow-rightOnly lg:pt-[90px] md:pt-[90px] mx:pt-[90px] sm:pt-20 xs:pt-4 px-6 xs:px-4 sm:px-4 lg:w-[450px] md:w-[450px] mx:w-[450px] xs:w-full sm:w-[calc(100vw)] lg:h-screen h-full ${selectedPatient !== null && 'xs:w-fit xs:px-0'}`}
        >
          {selectedPatient !== null && (isMobile || isTablet) ? (
            <></>
          ) : (
            <>
              <div className='flex items-center justify-between'>
                <span className='font-exo2 font-semibold text-textPrimary-100 text-2xl'>
                  {t('patientsChats')}
                </span>
                <PopupMenu
                  onSelectValue={(val) => setStatus(val.value)}
                  options={filterOptions(t)}
                >
                  <Image
                    className='hover:bg-secondary-100 rounded-[4px]'
                    src={filter}
                    alt='filter'
                  />
                </PopupMenu>
              </div>
              <div className='mt-9 mb-4 flex flex-col'>
                <SearchField
                  onChange={debounce((val) => onSearchPatient(val), 300)}
                  placeholder={`${t('searchByName')}`}
                  className='rounded-2xl h-[52px] w-full'
                />
              </div>
              {isLoading ? (
                <div className='h-screen items-center justify-center flex'>
                  <CircularProgress />
                </div>
              ) : (
                <PatientListing
                  patients={patients}
                  selectedPatientId={selectedPatient?.patientId}
                  onTapPatient={(patient) =>
                    router.push(`communication?patient_id=${patient.channel}`)
                  }
                  onLoadMoreData={onLoadMoreData}
                  paginationLoading={paginationLoading}
                />
              )}
            </>
          )}
        </div>
        {patientLoading ? (
          isMobile || isTablet ? (
            <Loader />
          ) : (
            <div className='flex h-screen w-full items-center justify-center'>
              <CircularProgress />
            </div>
          )
        ) : selectedPatient !== null ? (
          <ChatView
            patientImage={selectedPatient?.profileImage ?? ''}
            patientName={selectedPatient?.patientName}
            patientId={selectedPatient?.patientId}
            treatmentKey={selectedPatient?.treatmentKey}
            chatHistory={chatHistory}
            chatLoading={chatLoading}
            onClickBack={() => {
              dispatch(onSetSelectedPatient(null));
              router.back();
            }}
            isMobile={isMobile || isTablet}
            width={'w-full'}
            channel={selectedPatient.channel}
          />
        ) : (
          !isMobile &&
          !isTablet && (
            <EmptyView
              icon={noActiveChat}
              title={
                patients.length > 0 ? t('noChatsSelected') : t('noUserNow')
              }
              desc={
                patients.length > 0
                  ? t('youCurrentlyDontHaveOngoing')
                  : t('itSeemsLikeNoUsers')
              }
              width={286}
              height={231}
              className={'w-full h-full mt-[70px]'}
            />
          )
        )}
      </div>
    );
  };

  return renderChatUI();
};

export default CommunicationPage;
