import { ModalComponent } from '@/components/modal';
import { ModalRefProps } from '@/lib/models/modalComponent';
import { useTranslations } from 'next-intl';
import {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
} from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { DailyPainReadings } from './dailyPainReadings';
import { PainSummaryProps } from '@/lib/models/painSummary';
import { getDateFormattedFromString, getFirstName } from '@/utils/helpers';
import { DailyPrompts } from './dailyPrompts';
import { PatientAnalyticsStateModel } from '@/lib/models/patientAnalyticsStateModel';
import { StoreType } from '@/lib/redux/store';
import { CircularProgress } from '@mui/material';
import { onFetchFollowUpReadings, onFetchPainSummary } from '@/lib/redux/patientAnalyticsSlice/patientAnalyticsSlice';

export interface PainSummaryModalRefProps {
  openModal: (recordDate: string) => void;
}

const painSummaryModal = (
  props: PainSummaryProps,
  ref: React.Ref<PainSummaryModalRefProps | undefined>,
) => {
  const { patientName, treatmentKey } = props || {};
  const t = useTranslations();
  const dispatch = useDispatch();
  const [recordDate, setRecordDate] = useState('');
  const modalRef = useRef<ModalRefProps>();
  const { painSummary, promptReadings, summaryLoading } = useSelector<
    StoreType,
    PatientAnalyticsStateModel
  >((state) => state.patientAnalyticsReducer);

  useImperativeHandle(ref, () => ({
    openModal(recordDate: string) {
      setRecordDate(recordDate);
      modalRef.current?.onOpenModal();
    },
  }));

  useEffect(() => {
    if (treatmentKey && recordDate) {
      dispatch(
        onFetchFollowUpReadings({
          treatmentKey,
          recordDate,
        }),
      );

      dispatch(
        onFetchPainSummary({
          treatmentKey: treatmentKey,
          recordDate,
        }),
      );
    }
  }, [treatmentKey, recordDate]);

  const date = getDateFormattedFromString(recordDate ?? '', 'MMM DD');
  const firstName = getFirstName(patientName);

  return (
    <ModalComponent
      ref={modalRef}
      title={`${date} pain summary of ${firstName}`}
      width='w-[1025px]'
      height='h-[756px]'
    >
      {summaryLoading ? (
        <div className='bg-white items-center flex justify-center h-screen w-full'>
          <CircularProgress />
        </div>
      ) : (
        <>
          <DailyPrompts promptReadings={promptReadings} />
          <DailyPainReadings painSummary={painSummary} />
        </>
      )}
    </ModalComponent>
  );
};

export const PainSummaryModal = forwardRef(painSummaryModal);
