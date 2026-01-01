import { ModalComponent } from '@/components/modal';
import { ModalRefProps } from '@/lib/models/modalComponent';
import { ResponseSheetModalProps } from '@/lib/models/responseSheetModal';
import { useTranslations } from 'next-intl';
import { forwardRef } from 'react';

const responseSheetModal = (
  props: ResponseSheetModalProps,
  ref: React.Ref<ModalRefProps | undefined>,
) => {
  const { userName, responseSheetData } = props || {};
  const t = useTranslations();

  return (
    <ModalComponent
      ref={ref}
      title={`${userName} ${t('reportSummary').toLowerCase()}`}
      width='mx:w-[900px] lg:w-[975px]'
      height={'sm:h-full mx:h-[700px] lg:h-[550px]'}
      horizontalPadding='px-6'
    >
      <div className='flex flex-col'>
        <span className='font-semibold text-textPrimary-100 text-xl mb-6'>
          {t('detailedSummaryConversation')}
        </span>
        <span className='font-normal text-base text-textPrimary-100 whitespace-pre-line'>
          {responseSheetData.summary}
        </span>
        <span className='font-semibold text-textPrimary-100 text-xl my-6'>
          {`${t('communicationBetweenChatAssistant')} & ${userName.replace("'s", '')}`}
        </span>
        {responseSheetData.conversation.map((conv) => (
          <div className='mb-2 flex flex-col'>
            <span className='font-bold text-base text-textPrimary-100 mb-2'>
              {`${t('ai')}: `}
              <span className='font-normal'>{conv.ai}</span>
            </span>
            <span className='font-bold text-base text-textPrimary-100'>
              {`${t('patient')}: `}
              <span className='font-normal'>{conv.patient}</span>
            </span>
          </div>
        ))}
      </div>
    </ModalComponent>
  );
};

export const ResponseSheetModal = forwardRef(responseSheetModal);
