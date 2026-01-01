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
import { PatientProfileView } from './userProfilesView/patientProfileView';
import { ProviderProfileView } from './userProfilesView/providerProfileView';
import { ArchivePatientProfileView } from './userProfilesView/archivePatientProfileView';
import { UserProfileDetailsModalRefProps } from '@/lib/models/userProfileDetailsModalRef';
import { PatientStatus, ProviderRoleTypes } from '@/utils/enums';
import { useDispatch } from 'react-redux';
import { useSelector } from 'react-redux';
import { StoreType } from '@/lib/redux/store';
import { UserProfileDetailsStateModel } from '@/lib/models/userProfileDetailsStateModel';
import { Loader } from '@/components/loader';
import {
  getAge,
  getDateFormattedFromString,
  getFirstLettersOfEachWord,
} from '@/utils/helpers';
import {
  onClearUserProfileDetailsState,
  onFetchArchivePatientInfo,
  onFetchPatientInfo,
  onFetchProviderInfo,
  onFetchReadings,
  onGenerateQr,
  onUpdatePatientStatus,
} from '@/lib/redux/userProfileDetailsSlice/userProfileDetailsSlice';
import { CommunicationStateModel } from '@/lib/models/communicationStateModel';

const userProfileDetailsModal = (
  props: { handleModalOpenState: (val: boolean) => void; isClicked?: boolean },
  ref: React.Ref<UserProfileDetailsModalRefProps | undefined>,
) => {
  const { handleModalOpenState, isClicked } = props || {};
  const t = useTranslations();
  const dispatch = useDispatch();
  const modalRef = useRef<ModalRefProps>();
  const [isActive, setIsActive] = useState(false);
  const [userRole, setUserRole] = useState(ProviderRoleTypes.patient);
  const [isArchivedView, setIsArchivedView] = useState(false);
  const { chatHistory, chatLoading } = useSelector<
    StoreType,
    CommunicationStateModel
  >((state) => state.communicationReducer);

  const {
    isLoading,
    analyticsReadings,
    patientDetails,
    qrLoading,
    archivePatientDetails,
    providerDetails,
    updateStatusLoading,
  } = useSelector<StoreType, UserProfileDetailsStateModel>(
    (state) => state.userProfileDetailsReducer,
  );
  const {
    birthDate = '',
    gender = '',
    patientName = '',
    physicianName = '',
    pocName,
    surgeryType = '',
    treatmentStartDate,
    profileImage = '',
    patientId = '',
  } = archivePatientDetails || {};
  const {
    dob = '',
    email = '',
    firstName,
    gender: providerGender = '',
    isSubstitute,
    lastName,
    patientAssigned = 0,
    phoneNumber = '',
    profileImage: providerProfileImage = '',
    providerAssigned = 0,
    practice = '',
    schedule,
    providerId = '',
  } = providerDetails || {};

  useImperativeHandle(ref, () => ({
    openModal(
      userId: string,
      userRole: ProviderRoleTypes,
      isActive: boolean,
      isArchivedView: boolean,
    ) {
      setIsActive(isActive);
      setUserRole(userRole);
      setIsArchivedView(isArchivedView);

      switch (userRole) {
        case ProviderRoleTypes.patient:
          // Todo:- Will use it once archive list view is created.
          if (isArchivedView) {
            dispatch(onFetchArchivePatientInfo(userId));
          } else {
            dispatch(onFetchPatientInfo(userId));
          }
          break;
        case ProviderRoleTypes.poc:
        case ProviderRoleTypes.physician:
          dispatch(onFetchProviderInfo(userId));
          break;
      }
    },
  }));

  useEffect(() => {
    if (
      !isLoading &&
      isClicked &&
      (patientDetails !== null ||
        archivePatientDetails !== null ||
        providerDetails !== null)
    ) {
      modalRef.current?.onOpenModal();
      handleModalOpenState(true);
    }
  }, [isLoading, patientDetails, archivePatientDetails, providerDetails]);

  useEffect(() => {
    if (patientDetails?.treatmentKey) {
      dispatch(onFetchReadings(patientDetails?.treatmentKey));
    }
  }, [patientDetails?.treatmentKey]);

  const onReGenerateQr = () => {
    dispatch(onGenerateQr(patientDetails?.patientId ?? ''));
  };

  const onDeletePatient = () => {
    dispatch(
      onUpdatePatientStatus({
        patientId: patientId ?? '',
        status: PatientStatus.deleted,
      }),
    );
  };

  const onUnarchivePatient = () => {
    dispatch(
      onUpdatePatientStatus({
        patientId: patientId ?? '',
        status: PatientStatus.unarchive,
      }),
    );
  };

  const renderBody = () => {
    switch (userRole) {
      case ProviderRoleTypes.patient:
        if (isArchivedView)
          return (
            <ArchivePatientProfileView
              details={{
                patientId: patientId,
                name: patientName,
                imageUrl: profileImage,
                designation: getFirstLettersOfEachWord(surgeryType),
                age: getAge(birthDate) ?? '-',
                gender: gender,
                dob: getDateFormattedFromString(birthDate, 'MMM DD, YYYY'),
                physicianName,
                pocName,
                treatmentStartDate,
              }}
              onDeletePatient={onDeletePatient}
              onUnarchivePatient={onUnarchivePatient}
              updateStatusLoading={updateStatusLoading}
            />
          );
        else
          return (
            <PatientProfileView
              patientDetails={patientDetails}
              analyticsReadings={analyticsReadings}
              onReGenerateQr={onReGenerateQr}
              qrLoading={qrLoading}
              isActive={isActive}
              chatLoading={chatLoading}
              chatHistory={chatHistory}
            />
          );

      case ProviderRoleTypes.physician:
      case ProviderRoleTypes.poc:
        return (
          <ProviderProfileView
            userRole={userRole}
            providerDetails={{
              age: getAge(dob) ?? '-',
              email: email,
              phone: phoneNumber,
              patientsAssigned: patientAssigned,
              subordinates: providerAssigned,
              gender: providerGender,
              imageUrl: providerProfileImage,
              name: `${firstName} ${lastName}`,
              practice,
              providerId,
            }}
            isSubstitute={isSubstitute}
            substituteSchedule={{
              shiftDays: schedule?.daysOfWeek ?? [],
              shiftStartTime: schedule?.startTime ?? '',
              shiftEndTime: schedule?.endTime ?? '',
            }}
          />
        );
    }
  };

  const getHeight = () => {
    switch (userRole) {
      case ProviderRoleTypes.patient:
        return isActive ? 'mx:h-[45rem] sm:h-full' : 'mx:h-[560px] sm:h-full';
      case ProviderRoleTypes.poc:
      case ProviderRoleTypes.physician:
        return 'mx:h-[620px] sm:h-full';
    }
  };

  const getModalTitle = () => {
    switch (userRole) {
      case ProviderRoleTypes.patient:
        return t('patient');
      case ProviderRoleTypes.poc:
        return t('poc');
      case ProviderRoleTypes.physician:
        return t('doctor');
      default:
        return t('patient');
    }
  };

  const onCloseModal = () => {
    dispatch(onClearUserProfileDetailsState());
    handleModalOpenState(false);
  };

  if (isLoading) {
    return <Loader />;
  }

  return (
    <ModalComponent
      ref={modalRef}
      title={getModalTitle()}
      width='lg:w-[975px]'
      height={getHeight()}
      onClose={onCloseModal}
    >
      {renderBody()}
    </ModalComponent>
  );
};

export const UserProfileDetailsModal = forwardRef(userProfileDetailsModal);
