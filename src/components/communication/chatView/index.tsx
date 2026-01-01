import { ProfileImageContainer } from '@/components/profileImageContainer';
import { SearchField } from '@/components/searchField';
import { Tabs } from '@/components/tabs';
import { ChatViewProps } from '@/lib/models/chatView';
import { ITabsData } from '@/lib/models/tabs';
import { getFirstName, hasPermissions } from '@/utils/helpers';
import { useTranslations } from 'next-intl';
import { EmptyView } from '../emptyView';
import {
  arrowGrey,
  infoBlue,
  noChatIllustration,
  summary,
} from '../../../../public/assets/images';
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { ChatHistory } from './chatHistory';
import { CircularProgress, Grid } from '@mui/material';
import { debounce } from 'lodash';
import Image from 'next/image';
import { SendMessage } from './sendMessage';
import { ChatRolesType, MsgType, UpdateChatRequestType } from '@/utils/enums';
import { StoreType } from '@/lib/redux/store';
import { CommunicationStateModel } from '@/lib/models/communicationStateModel';
import {
  onSendMessage,
  onSetSelectedRole,
  onFetchAIChatHistory,
  onFetchProviderChatHistory,
  onUpdateChatRequest,
} from '@/lib/redux/communicationReducer/communicationSlice';
import {
  fetchAiMessageSubscription,
  fetchMessageSubscription,
} from '@/lib/api/graphqlQueries/communicationGql';
import { useGqlSubscription } from '@/lib/appHooks/useGqlSubscription';
import {
  ChatHistoryResponse,
  PatientChatRequestData,
} from '@/lib/models/aiChatHistoryResponse';
import { useRouter } from 'next/navigation';
import { GlobalStateModel } from '@/lib/models/globalStateModel';
import { useIsSmallDesktop, useIsTablet } from '@/lib/appHooks/useIsMobile';

export const ChatView = (props: ChatViewProps) => {
  const {
    patientId,
    patientName,
    patientImage,
    chatHistory,
    treatmentKey,
    chatLoading,
    onClickBack,
    isMobile,
    fromPatientProfile,
    width = 'w-full',
    searchWidth = 'w-full',
    channel,
  } = props || {};
  const t = useTranslations();
  const dispatch = useDispatch();
  const [searchVal, setSearchVal] = useState('');
  const [matchCount, setMatchCount] = useState(0);
  const [currentMatchIndex, setCurrentMatchIndex] = useState(0);
  const [indices, setIndices] = useState<number[]>([]);
  const [message, setMessage] = useState('');
  const { selectedRole, patientData } = useSelector<
    StoreType,
    CommunicationStateModel
  >((state) => state.communicationReducer);
  const [writeInChat, setWriteInChat] = useState<boolean>(false);
  const { userData, rolesConfig } = useSelector<StoreType, GlobalStateModel>(
    (state) => state.globalReducer,
  );
  const isChatHistoryEmpty = chatHistory.length === 0;
  const { data, startSubscription } = useGqlSubscription();
  const router = useRouter();
  const { isSmallDesktop } = useIsSmallDesktop();
  const { isTablet } = useIsTablet();

  useEffect(() => {
    if (data) {
      const {
        channel,
        created_at,
        is_patient,
        message,
        meta_data,
        msg_type,
        profile_image,
        user_name,
        mid,
        chat_type,
        end_body,
      } = (data || {}) as ChatHistoryResponse;
      const payload = {
        channel,
        timestamp: created_at,
        isPatient: is_patient,
        message,
        msgType: msg_type,
        userName: user_name,
        userImage: profile_image,
        metaData: meta_data ? JSON.parse(meta_data) : null,
        mid,
        endBody: end_body,
      };

      if (chat_type === selectedRole || selectedRole === ChatRolesType.ai) {
        if (chatHistory.length !== 0) {
          const lastMsgMid = chatHistory[chatHistory.length - 1]?.mid;
          if (mid !== lastMsgMid) {
            dispatch(onSendMessage(payload));
          }
        } else {
          dispatch(onSendMessage(payload));
        }
      }
    }
  }, [data]);

  useEffect(() => {
    if (selectedRole !== ChatRolesType.ai) {
      startSubscription(selectedRole, patientId, fetchMessageSubscription);
    } else if (selectedRole === ChatRolesType.ai && patientData?.channel) {
      startSubscription(
        selectedRole,
        patientData?.channel,
        fetchAiMessageSubscription,
      );
    }
  }, [selectedRole]);

  useEffect(() => {
    switch (selectedRole) {
      case ChatRolesType.ai:
        dispatch(onFetchAIChatHistory(patientId));
        break;
      case ChatRolesType.physician:
        dispatch(
          onFetchProviderChatHistory({
            patientId,
            chatType: ChatRolesType.physician,
          }),
        );
        break;
      case ChatRolesType.poc:
        dispatch(
          onFetchProviderChatHistory({
            patientId,
            chatType: ChatRolesType.poc,
          }),
        );
        break;
    }
  }, [patientId, selectedRole]);

  const tabs: ITabsData[] = [
    hasPermissions(userData?.role, 'viewAiChatCM', rolesConfig) && {
      label: t('ai'),
      value: ChatRolesType.ai,
    },
    hasPermissions(userData?.role, 'viewPhysicianChatCM', rolesConfig) && {
      label: t('physician'),
      value: ChatRolesType.physician,
    },
    hasPermissions(userData?.role, 'viewPocChatCM', rolesConfig) && {
      label: t('poc'),
      value: ChatRolesType.poc,
    },
  ].filter((tab) => tab !== false) as ITabsData[];

  useEffect(() => {
    if (tabs.length > 0 && !tabs.some((tab) => tab.value === selectedRole)) {
      dispatch(onSetSelectedRole(tabs[0].value as ChatRolesType));
    }
  }, [tabs]);

  useEffect(() => {
    if (
      selectedRole === ChatRolesType.physician &&
      hasPermissions(userData?.role, 'writePhysicianChatCM', rolesConfig)
    ) {
      setWriteInChat(true);
    } else if (
      selectedRole === ChatRolesType.poc &&
      hasPermissions(userData?.role, 'writePocChatCM', rolesConfig)
    ) {
      setWriteInChat(true);
    } else {
      setWriteInChat(false);
    }
  }, [userData, rolesConfig, selectedRole]);

  useEffect(() => {
    const delayedSearch = debounce(() => {
      if (searchVal) {
        let foundIndices: number[] = [];
        for (let index = 0; index < chatHistory.length; index++) {
          const history = chatHistory[index];
          const matchLength = history?.message?.match(
            new RegExp(searchVal, 'gi'),
          );

          if (history.msgType === MsgType.text && matchLength) {
            const indexes = Array(matchLength.length).fill(index);
            foundIndices = [...foundIndices, ...indexes];
          }
        }

        setIndices(foundIndices.reverse());
        setMatchCount(foundIndices.length);
        setCurrentMatchIndex(foundIndices.length > 0 ? 0 : -1);
      }
    }, 300);

    delayedSearch();
    return delayedSearch.cancel;
  }, [searchVal, chatHistory]);

  const checkFirstMessageSend = () => {
    if (
      chatHistory.filter(
        (history) =>
          !history.isPatient && history.msgType !== MsgType.patientChatRequest,
      )?.length > 0
    ) {
      return true;
    }

    let isFirstMessageSend = false;

    const messages = chatHistory.filter(
      (history) => history.msgType === MsgType.patientChatRequest,
    );
    messages.map((e) => {
      const metaData = e.metaData as PatientChatRequestData;
      if (metaData.request_accepted) {
        isFirstMessageSend = true;
      }
    });

    return isFirstMessageSend;
  };

  const handleNext = () => {
    if (indices.length > 0) {
      setCurrentMatchIndex(
        (prevIndex) => (prevIndex - 1 + indices.length) % indices.length,
      );
    }
  };

  const handlePrevious = () => {
    if (indices.length > 0) {
      setCurrentMatchIndex((prevIndex) => (prevIndex + 1) % indices.length);
    }
  };

  const handleSearch = (val: string) => {
    setSearchVal(val);
    setCurrentMatchIndex(0);
  };

  const onEndChat = () => {
    dispatch(
      onUpdateChatRequest({
        status: UpdateChatRequestType.endChat,
        userId: patientId,
        providerId: (userData?.userId ?? '') as string,
      }),
    );
  };

  const isChatEnable = () => {
    if (selectedRole === ChatRolesType.physician) {
      return patientData?.providerChatActivated;
    }

    return patientData?.pocChatActivated;
  };

  return (
    <div
      className={`flex flex-col md:h-[831px] ${isMobile ? `xs:mt-2 ${fromPatientProfile ? 'sm:mt-2' : 'sm:mt-20'} pl-4 ${width} ${!fromPatientProfile && 'fixed'}` : 'mt-[50px] md:mt-[50px] sm:mt-[50px] w-full'}`}
    >
      {!fromPatientProfile && (
        <div
          className={`pb-6 border-solid border-b-[1px] border-t-0 border-l-0 border-r-0 border-borderColor flex items-center justify-between ${isMobile ? 'pl-0 pt-0' : 'pl-10 lg:pt-10 sm:pt-10 md:pt-10'}`}
        >
          <div className='flex items-center'>
            <Image
              src={arrowGrey}
              alt='arrowGrey'
              className={`transform -rotate-90 lg:hidden md:hidden mx:hidden ${isMobile && 'mr-2'}`}
              onClick={onClickBack}
            />
            <ProfileImageContainer
              imageUrl={patientImage}
              name={getFirstName(patientName)}
              height={42}
              width={42}
              rounded='rounded-full'
              textSize='text-base'
              imageType='PATIENT'
            />
            <span className='font-exo2 font-medium text-[20px] text-textPrimary-100 ml-4'>
              {patientName}
            </span>
          </div>
          {hasPermissions(userData?.role, 'userReportSummary', rolesConfig) && (
            <div
              className='flex items-center cursor-pointer xs:ml-2 xs:mt-2 xs:mr-0 mx:mr-[7rem] sm:mr-6'
              onClick={() =>
                router.push(
                  `communication/report-summary?treatment_key=${treatmentKey}&patient_id=${channel}`,
                )
              }
            >
              {!isMobile && (
                <span className='font-exo2 font-medium text-textPrimary-100 text-base mr-2.5'>
                  {t('viewReportSummaries')}
                </span>
              )}
              <Image
                src={summary}
                alt='summary'
                width={28}
                height={28}
              />
            </div>
          )}
        </div>
      )}
      <Grid
        container
        className={`flex ${isMobile ? 'pl-0 pr-0 mt-2' : `pl-10 ${(isSmallDesktop || isTablet) ? 'mt-2' : 'mt-8'} pr-[110px]`} items-center justify-between`}
      >
        <Grid
          item
          xs={12}
          lg={fromPatientProfile ? 12 : 6}
          md={fromPatientProfile ? 12 : 6}
          sm={12}
          className={`flex ${isMobile && 'justify-center'}`}
        >
          <Tabs
            key={'tabs_chart_view'}
            tabsData={tabs}
            onValueChange={(_, val) => dispatch(onSetSelectedRole(val))}
            defaultValue={selectedRole}
            disabled={chatLoading}
            className={isMobile ? 'w-full' : ''}
            variant={isMobile ? 'scrollable' : undefined}
            tabClassName={tabs?.length}
            customWidth=' xs:w-32 sm:w-24 mx:min-w-24 md:w-36 '
          />
        </Grid>
        <Grid
          item
          xs={12}
          lg={fromPatientProfile ? 12 : 6}
          md={fromPatientProfile ? 12 : 6}
          sm={fromPatientProfile ? 12 : 6}
          className={`flex mx:mt-2 justify-end ${isMobile && 'justify-start'} ${isMobile ? 'hidden' : ''}`}
        >
          {hasPermissions(userData?.role, 'searchInChatCM', rolesConfig) && (
            <SearchField
              onChange={handleSearch}
              placeholder={`${t('searchInChat')}`}
              className={`rounded-2xl h-[52px] ${isMobile ? `mt-2 ${searchWidth}` : `${isTablet || isSmallDesktop ? 'w-[280px]' : 'w-[308px]'}`}`}
              hasMultiSearch={!!searchVal}
              totalCount={matchCount}
              currentCount={currentMatchIndex}
              onClearText={() => setSearchVal('')}
              value={searchVal}
              onTapNext={handleNext}
              onTapPrevious={handlePrevious}
            />
          )}
        </Grid>
      </Grid>
      <div
        className={`mt-4 relative ${selectedRole !== ChatRolesType.ai && 'pb-10'} bg-secondary-400 flex-grow mb-20 ${isMobile ? 'mx-0' : 'ml-10 mr-[110px]'} border-backgroundColor border-solid rounded-xl border-[1px] flex flex-col ${isChatHistoryEmpty || chatLoading ? 'items-center justify-center' : ''} overflow-hidden`}
      >
        <>
          {chatLoading ? (
            <CircularProgress />
          ) : isChatHistoryEmpty ? (
            <EmptyView
              icon={noChatIllustration}
              title={t('noChatHistory')}
              desc={t('noMessagesChatStartChatting')}
              width={270}
              height={210}
              isMobile={isMobile}
            />
          ) : (
            <ChatHistory
              chatHistory={chatHistory}
              searchVal={searchVal}
              currentMatchIndex={currentMatchIndex}
              indices={indices}
              isMobile={isMobile}
              patientName={patientName}
              selectedRole={selectedRole}
              onEndChat={onEndChat}
              isChatEnable={isChatEnable() ?? false}
            />
          )}
          {!(chatLoading || isChatHistoryEmpty) &&
            selectedRole !== ChatRolesType.ai &&
            !checkFirstMessageSend() &&
            (selectedRole === ChatRolesType.poc ||
              selectedRole === ChatRolesType.physician) && (
              <div className='flex justify-center xs:mx-1 items-center self-center mb-12 bg-chat-resolve-gradient px-4 py-2 rounded-[5px] w-fit'>
                <Image
                  src={infoBlue}
                  alt='infoBlue'
                />
                <div className='ml-4 flex flex-col'>
                  <span className='font-exo2 font-normal text-sm text-textPrimary-100'>
                    {t('firstMessageThreadStartConversation')}
                  </span>
                  <span className='font-exo2 font-bold text-sm text-textPrimary-100'>
                    {`${t('note')}: `}
                    <span className='font-normal'>
                      {t('patientsCannotSeeSummary')}
                    </span>
                  </span>
                </div>
              </div>
            )}
          {!chatLoading && selectedRole !== ChatRolesType.ai && writeInChat && (
            <div className='absolute bottom-0 left-0 right-0'>
              <SendMessage
                onChangeMessage={setMessage}
                message={message}
                isMobile={isMobile}
                channel={channel}
                patientId={patientId}
              />
            </div>
          )}
        </>
      </div>
    </div>
  );
};
