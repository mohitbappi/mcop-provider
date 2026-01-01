import { useTranslations } from 'next-intl';
import { Button, GradientButton } from '@/components/button';
import { PatientChatRequestProps } from '@/lib/models/patientChatRequest';
import { ProfileImageContainer } from '@/components/profileImageContainer';
import {
  getDateFormattedFromString,
  getFirstName,
  hasPermissions,
} from '@/utils/helpers';
import { useRef, useState } from 'react';
import { ModalRefProps } from '@/lib/models/modalComponent';
import { AssignPOCModal } from './assignPocModal';
import { useDispatch } from 'react-redux';
import { useSelector } from 'react-redux';
import { StoreType } from '@/lib/redux/store';
import { CommunicationStateModel } from '@/lib/models/communicationStateModel';
import { debounce } from 'lodash';
import {
  ChatRolesType,
  ProviderRoleTypes,
  UpdateChatRequestType,
} from '@/utils/enums';
import { POCsForPhysicianParsedData } from '@/lib/models/pocForPhysicianParserResponseModel';
import { DATE_FORMAT_WITHOUT_YEAR } from '@/utils/constants';
import { GlobalStateModel } from '@/lib/models/globalStateModel';
import {
  onFetchPOCsForPhysician,
  onUpdateAssignedPocId,
  onUpdateChatRequest,
} from '@/lib/redux/communicationReducer/communicationSlice';

export const PatientChatRequest = (props: PatientChatRequestProps) => {
  const { isMobile = false, data } = props || {};
  const {
    assigned_to_image: assignedToProfileImage = '',
    assigned_to_name: assignedToName = '',
    request_accepted: requestAccepted,
    is_reassigned: isReassigned,
    physician_name: physicianName,
    rejected_poc_name: rejectedPocName,
    updated_at: updatedAt = 0,
  } = data || {};
  const t = useTranslations();
  const assignPocRef = useRef<ModalRefProps>();
  const dispatch = useDispatch();
  const [updateType, setUpdateType] = useState<UpdateChatRequestType>();
  const {
    patientData,
    pocForPhysician,
    pocLoading,
    updateRequestLoading,
    selectedRole,
  } = useSelector<StoreType, CommunicationStateModel>(
    (state) => state.communicationReducer,
  );
  const { userData, rolesConfig } = useSelector<StoreType, GlobalStateModel>(
    (state) => state.globalReducer,
  );

  const {
    assignedPhysicianId = '',
    assignedPocId = '',
    patientId = 0,
  } = patientData || {};
  const updatedDate = getDateFormattedFromString(
    updatedAt,
    DATE_FORMAT_WITHOUT_YEAR,
  );

  const onOpenPOC = () => {
    assignPocRef.current?.onOpenModal();
    dispatch(
      onFetchPOCsForPhysician({
        physicianId: assignedPhysicianId,
        searchVal: '',
      }),
    );
  };

  const onSearch = (val: string) => {
    dispatch(
      onFetchPOCsForPhysician({
        physicianId: assignedPhysicianId,
        searchVal: val,
      }),
    );
  };

  const onTapAcceptRequest = () => {
    dispatch(
      onUpdateChatRequest({
        status: UpdateChatRequestType.accept,
        userId: patientId,
        providerId: (userData?.userId ?? '') as string,
      }),
    );
    setUpdateType(UpdateChatRequestType.accept);
  };

  const onAssignPOC = (pocData?: POCsForPhysicianParsedData) => {
    setUpdateType(UpdateChatRequestType.assign);
    assignPocRef.current?.onCloseModal();

    dispatch(onUpdateAssignedPocId(pocData?.providerId ?? ''));
    dispatch(
      onUpdateChatRequest({
        status: UpdateChatRequestType.assign,
        userId: patientId,
        providerId: (userData?.userId ?? '') as string,
        assignTo: pocData?.providerId,
        assignToImage: pocData?.profileImage,
        assignToName: `${pocData?.firstName} ${pocData?.lastName}`,
        toastMessage: assignedPocId
          ? t('pocChangedSuccessfully')
          : t('pocNotifiedSuccessfully'),
      }),
    );
  };

  const onRejectRequest = () => {
    setUpdateType(UpdateChatRequestType.reject);
    dispatch(
      onUpdateChatRequest({
        status: UpdateChatRequestType.reject,
        userId: patientId,
        providerId: (userData?.userId ?? '') as string,
      }),
    );
  };

  return (
    <>
      <div className='rounded-2xl bg-white border-borderColor border-solid border-[1px] pt-0 pb-4'>
        <div className='pb-2 border-solid border-borderColor rounded-tl-2xl pt-2 rounded-tr-2xl border-b-[1px] border-l-0 border-r-0 border-t-0 px-4 bg-textSecondary-200'>
          <span className='font-exo2 text-textPrimary-100/70 font-semibold text-sm'>
            {t('patientsChatRequest')}
          </span>
        </div>
        <div
          className={`mt-6 px-4 flex ${isMobile ? 'flex-col items-start' : 'flex-row items-center'} justify-between`}
        >
          <div className='flex items-center'>
            <span className='font-exo2 font-normal text-base text-textPrimary-100 mr-2.5'>{`${t('assignedTo')}:`}</span>
            <ProfileImageContainer
              imageUrl={assignedToProfileImage}
              name={getFirstName(assignedToName)}
              height={30}
              width={30}
              rounded='rounded-full'
              textSize='text-sm'
            />
            <span className='ml-2 font-exo2 font-semibold text-base text-textPrimary-100'>
              {assignedToName}
            </span>
          </div>
          {updatedAt > 0 && (
            <span
              className={`w-[150px] font-exo2 font-normal text-sm text-textPrimary-100/70 ${isMobile ? 'mt-2' : 'text-right'}`}
            >
              {!!rejectedPocName
                ? `${t('rejectedBy')} ${rejectedPocName} ${t('on')} ${updatedDate}`
                : requestAccepted
                  ? `${t('acceptedOn')} ${updatedDate}`
                  : selectedRole === ChatRolesType.poc
                    ? isReassigned
                      ? `${t('rejectedBy')} ${t('you')} ${t('on')} ${updatedDate}`
                      : `${t('by')} ${physicianName} ${t('on')} ${updatedDate}`
                    : `${t('byYouOn')} ${updatedDate}`}
            </span>
          )}
        </div>
        {!(isReassigned || requestAccepted) && (
          <div
            className={`${isMobile ? 'flex-col' : 'flex'} items-center mt-6 justify-center ${isMobile ? 'mx-4' : 'mx-0'}`}
          >
            {(selectedRole === ChatRolesType.poc ||
              hasPermissions(userData?.role, 'reassignPocCM', rolesConfig)) && (
              <Button
                label={
                  selectedRole === ChatRolesType.poc
                    ? t('reject')
                    : t('assignPoc')
                }
                type='button'
                variant='outlined'
                onClick={
                  selectedRole === ChatRolesType.poc
                    ? onRejectRequest
                    : onOpenPOC
                }
                className={`h-10 ${isMobile && 'w-full'}`}
                disabled={updateRequestLoading}
                loading={
                  (updateType === UpdateChatRequestType.assign ||
                    updateType === UpdateChatRequestType.reject) &&
                  updateRequestLoading
                }
              />
            )}
            <div className={`ml-4 ${isMobile && 'mb-4'}`} />
            {hasPermissions(
              userData?.role,
              'acceptPatientChatRequestCM',
              rolesConfig,
            ) &&
              ((selectedRole == ChatRolesType.poc &&
                userData?.role === ProviderRoleTypes.poc) ||
                (selectedRole == ChatRolesType.physician &&
                  userData?.role === ProviderRoleTypes.physician) || userData?.role === ProviderRoleTypes.admin) && (
                <GradientButton
                  label={t('acceptRequest')}
                  type='button'
                  onClick={onTapAcceptRequest}
                  className={`h-10 ${isMobile && 'w-full'}`}
                  disabled={updateRequestLoading}
                  loading={
                    updateType === UpdateChatRequestType.accept &&
                    updateRequestLoading
                  }
                />
              )}
          </div>
        )}
      </div>
      <AssignPOCModal
        ref={assignPocRef}
        loading={pocLoading}
        pocList={pocForPhysician}
        assignedPocId={assignedPocId}
        onSearch={debounce((val) => onSearch(val), 300)}
        onAssignPOC={onAssignPOC}
      />
    </>
  );
};
