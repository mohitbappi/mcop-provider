import { MessageBubble } from './messageBubble';
import { ChatHistoryProps } from '@/lib/models/chatHistory';
import { getFirstName, hasPermissions } from '@/utils/helpers';
import {
  chatActionButtons,
  getGroupMessagesByDate,
} from '@/utils/communicationUtils';
import { useEffect, useRef, useState } from 'react';
import { useTranslations } from 'next-intl';
import Image from 'next/image';
import { verticalEllipsesIcon } from '../../../../public/assets/images';
import { PopupMenu } from '@/components/popupMenu';
import { EndChat } from './endChat';
import { PopupOptionData } from '@/lib/models/popupMenu';
import { ViewPeopleModal } from './viewPeopleModal';
import { ModalRefProps } from '@/lib/models/modalComponent';
import { ChatRolesType } from '@/utils/enums';
import { useSelector } from 'react-redux';
import { StoreType } from '@/lib/redux/store';
import { GlobalStateModel } from '@/lib/models/globalStateModel';

export const ChatHistory = (props: ChatHistoryProps) => {
  const {
    chatHistory,
    searchVal,
    currentMatchIndex,
    indices = [],
    isMobile,
    patientName,
    selectedRole,
    onEndChat,
    isChatEnable = false,
  } = props || {};
  const t = useTranslations();
  const groupMessagesByDate = getGroupMessagesByDate(chatHistory);
  const itemRefs = useRef<HTMLLIElement[]>([]);
  const endOfMessagesRef = useRef<HTMLDivElement | null>(null);
  const [isEndChat, setIsEndChat] = useState(false);
  const viewPeopleRef = useRef<ModalRefProps>();

  const { userData, rolesConfig } = useSelector<StoreType, GlobalStateModel>(
    (state) => state.globalReducer,
  );

  const canEndChat = hasPermissions(userData?.role, 'endChatCM', rolesConfig);

  useEffect(() => {
    if (currentMatchIndex >= 0 && indices[currentMatchIndex] !== undefined) {
      const index = indices[currentMatchIndex];
      if (itemRefs.current[index]) {
        itemRefs.current[index]?.scrollIntoView({
          behavior: 'smooth',
          block: 'end',
        });
      }
    }
  }, [currentMatchIndex, indices]);

  useEffect(() => {
    scrollToEnd();
  }, [chatHistory, isEndChat]);

  const scrollToEnd = () => {
    if (endOfMessagesRef.current) {
      endOfMessagesRef.current?.scrollIntoView({ behavior: 'instant' });
    }
  };

  const handleActionButton = (val: PopupOptionData) => {
    switch (val.value) {
      // Todo:- Will implement post MVP.
      // case 'viewPeople':
      //   viewPeopleRef.current?.onOpenModal();
      case 'endChat':
        setIsEndChat(true);
        break;
    }
  };

  return (
    <>
      <div className='flex items-center justify-end mt-6 mr-6 mb-1 relative'>
        {/* Todo:- Will implement post MVP. */}
        {/* <div className='flex items-center rounded-[4px] border-blue-100 border-solid border-[1px] py-2 px-4 cursor-pointer'>
          <span className='font-exo2 font-medium text-base text-blue-100 mr-2'>
            {t('downloadChat')}
          </span>
          <Image
            src={download}
            alt='download'
          />
        </div> */}
        {selectedRole !== ChatRolesType.ai && isChatEnable && (
          <div className='ml-8 flex items-center justify-center mt-1'>
            {chatActionButtons(t, isChatEnable, canEndChat).length > 0 && (
              <PopupMenu
                onSelectValue={handleActionButton}
                options={chatActionButtons(t, isChatEnable, canEndChat)}
                hasCustomPosition
                position={{ left: -100, top: -15 }}
                showSelected={false}
              >
                <Image
                  className='hover:bg-secondary-100 p-1 rounded-[4px]'
                  src={verticalEllipsesIcon}
                  alt='verticalEllipsesIcon'
                  width={32}
                  height={32}
                />
              </PopupMenu>
            )}
          </div>
        )}
      </div>
      <div
        className={`flex flex-col overflow-scroll ${isMobile ? 'px-1 sm:px-4' : 'px-10'}`}
      >
        {groupMessagesByDate.map((group, index) => {
          return (
            <div
              key={group.date}
              className='flex flex-col'
            >
              <div className='flex items-center justify-center self-center sticky top-1 z-[100000000000]'>
                <div
                  className={`bg-white h-[34px] w-[136px] shadow-md flex items-center justify-center rounded-2xl mb-4`}
                >
                  <span className='font-exo2 font-medium text-textPrimary-100 text-sm'>
                    {group.date}
                  </span>
                </div>
              </div>
              <div className='overflow-scroll'>
                {group.messages.map((chat, ind) => {
                  const {
                    userName,
                    timestamp,
                    message,
                    userImage,
                    isAI,
                    metaData,
                    msgType,
                    isPatient = false,
                  } = chat || {};
                  const globalIndex = chatHistory.findIndex(
                    (msg) => msg.timestamp === chat.timestamp,
                  );

                  return (
                    <div
                      key={ind}
                      className={'mb-8'}
                      ref={(el: any) => (itemRefs.current[globalIndex] = el)}
                    >
                      <MessageBubble
                        userName={getFirstName(userName)}
                        time={timestamp}
                        message={message}
                        userImage={userImage}
                        isAI={isAI || isPatient}
                        metaData={metaData}
                        searchVal={searchVal}
                        isMobile={isMobile}
                        patientName={patientName}
                        msgType={msgType}
                        currentMatchIndex={currentMatchIndex}
                        globalIndex={globalIndex}
                        indices={indices}
                        selectedRole={selectedRole}
                      />
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
        {isEndChat && (
          <EndChat
            onTapNo={() => setIsEndChat(false)}
            onTapYes={() => {
              setIsEndChat(false);
              onEndChat();
            }}
          />
        )}
        <div ref={endOfMessagesRef} />
      </div>
      <ViewPeopleModal
        ref={viewPeopleRef}
        peopleList={[]}
      />
    </>
  );
};
