import Image from 'next/image';
import { list } from '../../../../../public/assets/images';
import { useTranslations } from 'next-intl';
import { ResponseSheetProps } from '@/lib/models/responseSheet';
import { ResponseSheetModal } from './responseSheetModal';
import { useRef } from 'react';
import { ModalRefProps } from '@/lib/models/modalComponent';
import { getPatientFormattedName } from '@/utils/communicationUtils';

export const ResponseSheet = (props: ResponseSheetProps) => {
  const { responseSheetData, patientName } = props || {};
  const t = useTranslations();
  const responseSheetRef = useRef<ModalRefProps>();

  return (
    <>
      <div className='flex items-center justify-between'>
        <div className='px-5 py-2 bg-secondary-100 rounded-xl border-solid border-borderColor border-[1px] flex items-center'>
          <Image
            src={list}
            alt='list'
          />
          <span className='ml-2 font-exo2 font-normal text-sm text-textPrimary-100'>
            {t('responseSheet')}
          </span>
        </div>
        <span
          className='ml-2 font-exo2 font-medium text-xl text-blue-100 cursor-pointer'
          onClick={() => responseSheetRef.current?.onOpenModal()}
        >
          {t('view')}
        </span>
      </div>
      <ResponseSheetModal
        ref={responseSheetRef}
        userName={getPatientFormattedName(patientName)}
        responseSheetData={responseSheetData}
      />
    </>
  );
};
