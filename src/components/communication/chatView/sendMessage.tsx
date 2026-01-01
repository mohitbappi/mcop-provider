import { useTranslations } from 'next-intl';
import Image from 'next/image';
import { add, send } from '../../../../public/assets/images';
import { InputField } from '@/components/inputField';
import { SendMessageProps } from '@/lib/models/sendMessage';
import { PopupMenu } from '@/components/popupMenu';
import {
  addButtonOptions,
  getFileUploadKey,
  uploadFileOnS3,
} from '@/utils/communicationUtils';
import { useState } from 'react';
import { useRef } from 'react';
import { PopupOptionData } from '@/lib/models/popupMenu';
import { useDispatch } from 'react-redux';
import {
  onSendMessage,
  onAddChatMessage,
} from '@/lib/redux/communicationReducer/communicationSlice';
import dayjs from 'dayjs';
import {
  CommunicationStateModel,
  Message,
} from '@/lib/models/communicationStateModel';
import { MsgType } from '@/utils/enums';
import { ImageData, PdfData } from '@/lib/models/aiChatHistoryResponse';
import { useSelector } from 'react-redux';
import { StoreType } from '@/lib/redux/store';
import { GlobalStateModel } from '@/lib/models/globalStateModel';
import { useIsSmallDesktop } from '@/lib/appHooks/useIsMobile';
import { v4 as uuidv4 } from 'uuid';

export const SendMessage = (props: SendMessageProps) => {
  const { onChangeMessage, message, channel, patientId, isMobile } =
    props || {};
  const t = useTranslations();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [uploadType, setUploadType] = useState('');
  const [open, setOpen] = useState(false);
  const { isSmallDesktop } = useIsSmallDesktop();
  const dispatch = useDispatch();
  const { selectedRole } = useSelector<StoreType, CommunicationStateModel>(
    (state) => state.communicationReducer,
  );
  const { userData } = useSelector<StoreType, GlobalStateModel>(
    (state) => state.globalReducer,
  );

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];

    if (file) {
      const objectUrl = URL.createObjectURL(file);
      const key = getFileUploadKey(
        file.name,
        patientId,
        uploadType === 'uploadPhoto' ? 'media' : 'document',
      );

      uploadFileOnS3(key, file);
      sendMessage(objectUrl, file.name, key);
    }
  };

  const handleClick = (val: PopupOptionData) => {
    setUploadType(val.value);
    setTimeout(() => {
      fileInputRef.current?.click();
    }, 300);
  };

  const sendMessage = (imageUrl = '', imageName = '', key = '') => {
    let messagePayload = {
      timestamp: parseInt((dayjs().valueOf() / 1000).toString()),
      isPatient: false,
      mid: uuidv4(),
    } as Message;
    let requestMetaDataPayload = null;

    switch (uploadType) {
      case 'uploadPhoto':
        messagePayload = {
          ...messagePayload,
          message: '',
          msgType: MsgType.image,
          userName: userData?.fullName ?? '',
          userImage: userData?.profile ?? '',
          metaData: {
            image_key: imageUrl,
            image_name: imageName,
          } as ImageData,
        };

        requestMetaDataPayload = JSON.stringify({
          image_key: key,
          image_name: imageName,
        } as ImageData);
        break;
      case 'attachDocument':
        messagePayload = {
          ...messagePayload,
          message: '',
          msgType: MsgType.pdf,
          userName: userData?.fullName ?? '',
          userImage: userData?.profile ?? '',
          metaData: {
            pdf_key: imageUrl,
            pdf_name: imageName,
          } as PdfData,
        };

        requestMetaDataPayload = JSON.stringify({
          pdf_key: key,
          pdf_name: imageName,
        } as PdfData);
        break;
      default:
        messagePayload = {
          ...messagePayload,
          message,
          msgType: MsgType.text,
          userName: userData?.fullName ?? '',
          userImage: userData?.profile ?? '',
        };
        break;
    }

    dispatch(onSendMessage(messagePayload));
    dispatch(
      onAddChatMessage({
        chatType: selectedRole,
        chatRequestPayload: {
          ...messagePayload,
          channel,
          userId: patientId,
          providerId: (userData?.userId ?? '') as string,
          metaData: requestMetaDataPayload,
        },
      }),
    );
    onChangeMessage('');
    setUploadType('');
  };

  return (
    <>
      <div
        className={`w-full flex items-center ${isMobile ? 'py-3' : 'py-4'} px-[26px] border-solid border-borderColor border-t-[1px] border-b-0 border-l-0 border-r-0 bg-white`}
      >
        <PopupMenu
          onSelectValue={(val) => handleClick(val)}
          options={addButtonOptions(t)}
          position={{ left: 0, top: -155 }}
          hasCustomPosition
          showSelected={false}
          width='w-[180px]'
          handleMenuVisibility={setOpen}
        >
          <div
            className={`flex items-center ${isMobile ? 'w-[42px]' : 'w-[76px]'} h-10 justify-center rounded-lg border-solid border-borderColor border-[1px] cursor-pointer`}
          >
            <Image
              src={add}
              alt='add'
              className={open ? 'transform rotate-45' : 'transform rotate-0'}
            />
          </div>
        </PopupMenu>
        <div
          className={`${isMobile ? 'mx-3 w-full' : 'mx-6 sm:w-full'}`}
        >
          <InputField
            label=''
            placeholder={t('askMeAnything')}
            onChange={onChangeMessage}
            value={message}
            onSubmit={() => (message ? sendMessage() : null)}
            maxLength={2000}
          />
        </div>
        <div
          className={`flex  ${message ? 'cursor-pointer' : 'opacity-50 cursor-not-allowed'} items-center ${isMobile ? 'w-[62px]' : 'w-[104px]'} h-10 justify-center rounded-lg border-solid border-borderColor border-[1px]`}
          onClick={() => (message ? sendMessage() : null)}
        >
          <span
            className={`mr-2 uppercase font-exo2 font-medium text-base text-textPrimary-100/50 ${(isMobile || isSmallDesktop) && 'hidden'}`}
          >
            {t('send')}
          </span>
          <Image
            src={send}
            alt='send'
          />
        </div>
      </div>
      <input
        type='file'
        accept={uploadType === 'uploadPhoto' ? 'image/*' : '.pdf'}
        onChange={handleFileChange}
        ref={fileInputRef}
        className='hidden'
      />
    </>
  );
};
