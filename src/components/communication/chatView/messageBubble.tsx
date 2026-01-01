import { MessageBubbleProps } from '@/lib/models/messageBubble';
import Image from 'next/image';
import { aiLogo } from '../../../../public/assets/images';
import { ProfileImageContainer } from '@/components/profileImageContainer';
import { ReportSummaryView } from './reportSummaryView';
import { ResponseSheet } from './responseSheet';
import { ReactNode } from 'react';
import { PatientChatRequest } from './patientChatRequest';
import { ChatRolesType, MsgType } from '@/utils/enums';
import { ImageView } from './imageView';
import { PdfView } from './pdfView';
import {
  EndChatData,
  ImageData,
  PatientChatRequestData,
  PdfData,
  ReportSummaryData,
  ResponseSheetData,
} from '@/lib/models/aiChatHistoryResponse';
import { ChatResolved } from './endChat/chatResolved';
import { getDateFormattedFromString } from '@/utils/helpers';

export const MessageBubble = (props: MessageBubbleProps) => {
  const {
    isAI = false,
    message,
    time,
    userImage,
    userName,
    metaData,
    searchVal = '',
    isMobile,
    currentMatchIndex,
    globalIndex,
    indices,
    patientName,
    msgType,
    selectedRole,
  } = props || {};

  let endChatMetaData = (
    msgType === MsgType.endChat ? metaData : {}
  ) as EndChatData;
  let imageMetaData = (msgType === MsgType.image ? metaData : {}) as ImageData;

  const getHighlightedText = (text: string, highlight: string) => {
    if (!highlight || !text) return text;
    const parts = text?.split(new RegExp(`(${highlight})`, 'gi'));
    let matchCounter = 0;

    return (
      <span>
        {parts.map((part, i) => {
          const isFocused =
            globalIndex === indices[currentMatchIndex] &&
            matchCounter ===
              indices.filter((index) => index === globalIndex).length -
                1 -
                indices
                  .slice(0, currentMatchIndex)
                  .filter((index) => index === globalIndex).length;
          matchCounter++;

          return part.toLowerCase() === highlight.toLowerCase() ? (
            <span
              key={i}
              className={`font-exo2  ${isFocused ? 'bg-yellow-200 text-textPrimary-100' : 'bg-blue-100 text-white'} p-0.5 font-normal text-base`}
            >
              {part}
            </span>
          ) : (
            part
          );
        })}
      </span>
    );
  };

  const getMessageBody = (): ReactNode => {
    switch (msgType) {
      case MsgType.text:
      case MsgType.recommendation:
        return (
          <>
            <span className='font-exo2 font-semibold text-base text-textPrimary-100'>
              {userName}
            </span>
            <span className='font-exo2 mt-2 font-normal text-base text-textPrimary-100 whitespace-pre-line'>
              {getHighlightedText(message, searchVal)}
            </span>
          </>
        );
      case MsgType.summary:
        const { readings } = (metaData || {}) as {
          readings: ReportSummaryData;
        };

        return <ReportSummaryView data={readings} />;
      case MsgType.image:
        const { image_key } = (metaData || {}) as ImageData;

        return (
          <ImageView
            imageUrl={image_key}
            isMobile={isMobile}
          />
        );
      case MsgType.responseSheet:
        const { data } = (metaData || {}) as ResponseSheetData;

        return (
          <ResponseSheet
            responseSheetData={data}
            patientName={patientName}
          />
        );
      case MsgType.patientChatRequest:
        return (
          <PatientChatRequest
            isMobile={isMobile}
            data={metaData as PatientChatRequestData}
            createdAt={time}
          />
        );
      case MsgType.pdf:
        const { pdf_key, pdf_name } = (metaData || {}) as PdfData;

        return (
          <PdfView
            pdfName={pdf_name}
            pdfUrl={pdf_key}
          />
        );
      default:
        return <></>;
    }
  };

  const getStyles = () => {
    switch (msgType) {
      case MsgType.text:
        return 'w-[522px] p-4';
      case MsgType.summary:
        return 'p-4 w-[386px]';
      case MsgType.image:
        return 'w-[522px] px-2 py-4';
      default:
        return 'w-[522px] p-4';
    }
  };

  if (endChatMetaData?.chat_resolved) {
    const { closed_by, updated_at } = endChatMetaData;

    return (
      <div className='flex items-center justify-center self-center'>
        <ChatResolved
          date={updated_at}
          resolvedByName={closed_by}
        />
      </div>
    );
  }

  return (
    <div
      className={`flex items-start ${isAI ? 'flex-row' : 'flex-row-reverse'}`}
    >
      {isAI && selectedRole === ChatRolesType.ai ? (
        <Image
          src={aiLogo}
          alt='aiLogo'
          height={isMobile ? 24 : 32}
          width={isMobile ? 24 : 32}
        />
      ) : (
        <ProfileImageContainer
          imageUrl={userImage}
          name={userName}
          height={isMobile ? 24 : 32}
          width={isMobile ? 24 : 32}
          rounded='rounded-full'
          textSize='text-sm'
        />
      )}
      <div
        className={`${getStyles()} ${isAI ? (isMobile ? 'ml-1' : 'ml-2') : isMobile ? 'mr-1' : 'mr-2'} rounded-bl-2xl rounded-br-2xl ${isAI ? 'rounded-tr-2xl' : 'rounded-tl-xl'} ${!isAI ? 'bg-blue-300' : 'bg-secondary-100/40'} flex flex-col`}
      >
        {getMessageBody()}
        <div
          className={`flex items-end ${msgType === MsgType.image ? 'justify-between' : 'justify-end'}`}
        >
          {msgType === MsgType.image && (
            <span className='font-exo2 text-secondary-200 font-normal text-sm'>
              {imageMetaData?.image_name}
            </span>
          )}
          <span className='flex mt-2 self-end font-exo2 text-secondary-200 font-normal text-sm'>
            {getDateFormattedFromString(time, 'hh:mm A')}
          </span>
        </div>
      </div>
    </div>
  );
};
