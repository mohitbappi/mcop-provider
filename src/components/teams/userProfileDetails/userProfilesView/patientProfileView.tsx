import { useIsMobile } from '@/lib/appHooks/useIsMobile';
import { useTranslations } from 'next-intl';
import { DetailCard } from '../userProfileCards/detailCard';
import { ContactCard } from '../userProfileCards/contactCard';
import { chatBlue } from '../../../../../public/assets/images';
import { HealthCard } from '../userProfileCards/healthCard';
import { OpStatsCard } from '../userProfileCards/opStatsCard';
import { QrView } from '../userProfileCards/qrView';
import Image from 'next/image';
import {
  getAge,
  getDateFormattedFromString,
  getFirstLettersOfEachWord,
} from '@/utils/helpers';
import { PatientProfileViewProps } from '@/lib/models/patientProfileView';
import { ChatView } from '@/components/communication/chatView';
import { useEffect, useRef, useState } from 'react';
import { TreatmentStatus } from '@/utils/enums';
import { onFetchChatThreadDetails } from '@/lib/redux/communicationReducer/communicationSlice';
import { useDispatch } from 'react-redux';

export const PatientProfileView = (props: PatientProfileViewProps) => {
  const {
    patientDetails,
    analyticsReadings,
    onReGenerateQr,
    qrLoading,
    isActive = false,
    chatHistory,
    chatLoading,
  } = props || {};
  const [showChat, setShowChat] = useState(false);
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const t = useTranslations();
  const { isMobile } = useIsMobile();
  const dispatch = useDispatch();
  const {
    birthDate = '-',
    email = '-',
    gender = '-',
    lastTrajectoryScore = 0,
    patientName = '-',
    phoneNumber = '-',
    physicianName = '-',
    pocName = '-',
    profileImage = '-',
    qrUrl = '-',
    surgeryType = '-',
    trajectoryScore = 0,
    treatmentStartDate = 0,
    id = 0,
    pod = 0,
    patientId = '',
    treatmentStatus = '',
  } = patientDetails || {};

  useEffect(() => {
    dispatch(onFetchChatThreadDetails(patientId));
  }, []);

  useEffect(() => {
    if (scrollRef.current && !chatLoading) {
      scrollRef.current?.scrollIntoView({ behavior: 'instant' });
    }
  }, [chatLoading]);

  if (showChat && isMobile) {
    return (
      <ChatView
        patientImage={profileImage}
        patientName={patientName}
        patientId={id}
        chatHistory={chatHistory}
        chatLoading={chatLoading}
        treatmentKey={patientDetails?.treatmentKey ?? 0}
        isMobile
        width='w-full'
        onClickBack={() => setShowChat(false)}
        searchWidth='w-full'
        channel={patientId}
      />
    );
  }

  return (
    <div className='flex flex-1 relative'>
      <div ref={scrollRef} />
      <div
        className={`flex flex-col mt-5 mr-6 xs:mr-0 flex-1 overflow-y-auto pb-20`}
      >
        <DetailCard
          details={{
            patientId: patientId,
            name: patientName,
            imageUrl: profileImage,
            designation: getFirstLettersOfEachWord(surgeryType),
            pod:
              treatmentStatus === TreatmentStatus.cancelled
                ? t('cancelled')
                : isActive
                  ? pod.toString()
                  : '-',
            age: getAge(birthDate) ?? '-',
            gender,
            lastTrajectoryScore,
            trajectoryScore: trajectoryScore,
          }}
        />
        <ContactCard
          emailId={email}
          phoneNumber={phoneNumber}
        />
        <HealthCard
          analyticsReadings={analyticsReadings}
          patientId={patientId}
          treatmentKey={patientDetails?.treatmentKey ?? 0}
        />
        <OpStatsCard
          physicianName={physicianName}
          pocName={isActive ? pocName : '-'}
          treatmentStartDate={getDateFormattedFromString(
            treatmentStartDate,
            'DD MMM, YYYY',
          )}
          horizontalPadding={isMobile ? 'px-4' : 'px-[35px]'}
        />
        {isMobile && !isActive && (
          <QrView
            onReGenerateQr={onReGenerateQr}
            qrCodeUrl={qrUrl}
            loading={qrLoading}
          />
        )}
      </div>
      {!isMobile && (
        <div className='max-h-screen'>
          {isActive && (
            <span className='font-exo2 mb-3 font-semibold text-base text-textPrimary-100 md:ml-4'>
              {t('patientChat')}
            </span>
          )}
          {isActive ? (
            <ChatView
              patientImage={profileImage}
              patientName={patientName}
              patientId={id}
              chatHistory={chatHistory}
              treatmentKey={patientDetails?.treatmentKey ?? 0}
              chatLoading={chatLoading}
              isMobile
              fromPatientProfile
              width='w-[30rem]'
              searchWidth='w-[346px]'
              channel={patientId}
            />
          ) : (
            <QrView
              onReGenerateQr={onReGenerateQr}
              qrCodeUrl={qrUrl}
              loading={qrLoading}
            />
          )}
        </div>
      )}
      {isActive && (
        <div
          onClick={() => setShowChat(true)}
          className='bg-white xs:fixed lg:hidden md:hidden sm:hidden h-20 rounded-tl-2xl rounded-tr-2xl shadow-topOnly flex justify-center items-center left-0 right-0 bottom-0'
        >
          <Image
            src={chatBlue}
            alt='chatBlue'
          />
          <span className='ml-2 font-exo2 text-sm text-blue-100 font-medium'>
            {t('viewChat')}
          </span>
        </div>
      )}
    </div>
  );
};
