import { PatientListingProps } from '@/lib/models/patientListing';
import { PatientDetailCard } from './patientDetailCard';
import { CircularProgress } from '@mui/material';
import { useEffect, useState } from 'react';

export const PatientListing = (props: PatientListingProps) => {
  const {
    patients,
    onTapPatient,
    onLoadMoreData,
    paginationLoading = false,
    selectedPatientId = 0,
  } = props || {};
  const [selectedPatient, setSelectedPatient] = useState<number | null>(null);

  useEffect(() => {
    setSelectedPatient(selectedPatientId);
  }, [selectedPatientId]);

  const handleScroll = (event: any) => {
    const bottom =
      event.target.scrollHeight - event.target.scrollTop - 20 <=
      event.target.clientHeight;
    if (bottom && !paginationLoading) {
      onLoadMoreData?.();
    }
  };

  return (
    <div
      className='overflow-scroll'
      onScroll={handleScroll}
    >
      {patients.map((patient) => {
        const {
          patientName,
          profileImage,
          patientId,
          isArchived,
          lastMessage,
          msgTime,
          unreadCount,
        } = patient || {};

        return (
          <PatientDetailCard
            key={patientId}
            imageUrl={profileImage ?? ''}
            patientName={patientName}
            onTapPatient={() => {
              onTapPatient(patient);
              setSelectedPatient(patientId);
            }}
            isArchived={isArchived}
            lastMessage={lastMessage}
            msgTime={msgTime}
            unreadCount={unreadCount}
            isSelected={selectedPatient === patientId}
          />
        );
      })}
      {paginationLoading && (
        <div className='flex items-center justify-center bg-white p-2'>
          <CircularProgress size={20} />
        </div>
      )}
    </div>
  );
};
