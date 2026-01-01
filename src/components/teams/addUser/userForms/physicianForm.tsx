import { Grid } from '@mui/material';
import {
  AdminToggleField,
  ContactNumberField,
  DobField,
  EmailField,
  FirstNameField,
  GenderField,
  LastNameField,
  SubstituteToggleField,
} from '@/components/teams/inputFields';
import { useSelector } from 'react-redux';
import { StoreType } from '@/lib/redux/store';
import { AddUserStateModel } from '@/lib/models/addUserStateModel';
import { GridContainer } from '../gridContainer';
import { useTranslations } from 'next-intl';
import { getPractice, getShiftDays } from '@/utils/addUserUtils';
import { TimePicker } from '@/components/timePicker';
import { PhysicianFormProps } from '@/lib/models/physicianForm';
import { useIsMobile } from '@/lib/appHooks/useIsMobile';
import Image from 'next/image';
import { infoIcon } from '../../../../../public/assets/images';
import { CustomDropdown } from '@/components/customDropdown';
import { useEffect } from 'react';
import { Option } from '@/lib/models/customDropdown';
import { ProviderRoleTypes } from '@/utils/enums';

export const PhysicianForm = (props: PhysicianFormProps) => {
  const {
    onHandleField,
    onGetPhysicians,
    onGetMorePhysicians,
    onGetPatients,
    onGetMorePatients,
    onSearchPatients,
    onSearchPhysicians,
    updateIsSubstitute,
    updateIsAdmin,
  } = props || {};
  let {
    firstName,
    lastName,
    gender,
    email,
    dob,
    contactNumber,
    userState,
    assignPatients,
    assignSubordinates,
    practice,
    shiftDays,
    shiftEndTime,
    shiftStartTime,
    substitutingFor,
  } = useSelector<StoreType, AddUserStateModel>(
    (state) => state.addUserReducer,
  );
  const {
    patientsList,
    patientsPaginationLoading,
    physicians,
    paginationLoading,
    isSubstitute,
    isAdmin,
    isLoading,
  } = userState || {};
  const t = useTranslations();
  const { isMobile } = useIsMobile();

  useEffect(() => {
    onGetPatients();
  }, []);

  useEffect(() => {
    onGetPhysicians(
      isSubstitute ? ProviderRoleTypes.substitute : ProviderRoleTypes.physician,
    );
  }, [isSubstitute]);

  const getShiftDaysField = () => {
    return (
      <GridContainer>
        <CustomDropdown
          label={t('daysOfShift')}
          errorMsg={shiftDays.errorMessage}
          options={getShiftDays(t)}
          onSelectOption={(value: Option[]) => {
            const val = value as Option[];
            onHandleField(shiftDays.key, val.map((e) => e.id).join(','));
          }}
          multiselect
          showCount
        />
      </GridContainer>
    );
  };

  const getShiftStartTimeField = () => {
    return (
      <GridContainer>
        <TimePicker
          label={t('shiftStartTime')}
          errorMsg={shiftStartTime.errorMessage}
          onChangeTime={(time: string) =>
            onHandleField(shiftStartTime.key, time)
          }
        />
      </GridContainer>
    );
  };

  const getShiftEndTimeField = () => {
    return (
      <GridContainer>
        <TimePicker
          label={t('shiftEndTime')}
          errorMsg={shiftEndTime.errorMessage}
          onChangeTime={(time: string) => onHandleField(shiftEndTime.key, time)}
        />
      </GridContainer>
    );
  };

  const getSubstitutingForField = () => {
    return (
      <GridContainer>
        <CustomDropdown
          label={t('substitutingFor')}
          errorMsg={substitutingFor.errorMessage}
          options={physicians}
          onSelectOption={(value: Option[]) => {
            const val = value;
            onHandleField(substitutingFor.key, val.map((e) => e.id).join(','));
          }}
          multiselect
          hasIcon
          hasSearch
          onLoadMoreData={() =>
            onGetMorePhysicians(ProviderRoleTypes.substitute)
          }
          onSearch={(val) =>
            onSearchPhysicians(val, ProviderRoleTypes.substitute)
          }
          paginationLoading={paginationLoading}
          searchPlaceholder={t('searchPhysician')}
          showCount
          isLoading={isLoading}
        />
      </GridContainer>
    );
  };

  const renderSummaryView = () => {
    return (
      <div className='mt-7 p-2 ml-6 bg-blue-100/10 rounded-lg border-solid border-[1px] border-blue-100 w-[360px] xs:w-full flex items-center h-fit'>
        <Image
          src={infoIcon}
          alt='infoIcon'
        />
        <span className='ml-2 font-exo2 font-normal text-sm text-blue-100'>
          {t('usualShiftDuration')}
        </span>
      </div>
    );
  };

  return (
    <Grid
      container
      rowSpacing={isMobile ? 3 : 5}
      columnSpacing={3}
    >
      <GridContainer>
        <FirstNameField
          field={firstName}
          onHandleChange={onHandleField}
          maxLength={40}
          minLength={2}
          isRequired={true}
        />
      </GridContainer>
      <GridContainer>
        <LastNameField
          field={lastName}
          onHandleChange={onHandleField}
          maxLength={40}
          minLength={2}
          isRequired={true}
        />
      </GridContainer>
      <GridContainer>
        <GenderField
          field={gender}
          onHandleChange={onHandleField}
          isRequired={true}
        />
      </GridContainer>
      <GridContainer>
        <DobField
          field={dob}
          onHandleChange={onHandleField}
          isRequired={true}
        />
      </GridContainer>
      <GridContainer>
        <EmailField
          field={email}
          onHandleChange={onHandleField}
          maxLength={50}
          isRequired={true}
        />
      </GridContainer>
      <GridContainer>
        <ContactNumberField
          field={contactNumber}
          onHandleChange={onHandleField}
          isRequired={true}
        />
      </GridContainer>
      <GridContainer>
        <CustomDropdown
          label={t('practice')}
          errorMsg={practice.errorMessage}
          options={getPractice()}
          onSelectOption={(value: Option[]) =>
            onHandleField(practice.key, value?.[0]?.id)
          }
          isRequired={true}
        />
      </GridContainer>
      {!isSubstitute && (
        <GridContainer>
          <CustomDropdown
            label={t('assignPatients')}
            errorMsg={assignPatients.errorMessage}
            options={patientsList}
            onSelectOption={(value: Option[]) => {
              const val = value as Option[];
              onHandleField(assignPatients.key, val.map((e) => e.id).join(','));
            }}
            multiselect
            hasIcon
            hasSearch
            onLoadMoreData={onGetMorePatients}
            showCount
            onSearch={onSearchPatients}
            paginationLoading={patientsPaginationLoading}
            searchPlaceholder={t('searchPatients')}
            isLoading={isLoading}
          />
        </GridContainer>
      )}
      {!isSubstitute && (
        <GridContainer>
          <CustomDropdown
            label={t('assignSubordinates')}
            errorMsg={assignSubordinates.errorMessage}
            options={physicians}
            onSelectOption={(value: Option[]) => {
              const val = value as Option[];
              onHandleField(
                assignSubordinates.key,
                val.map((e) => e.id).join(','),
              );
            }}
            multiselect
            hasIcon
            showCount
            hasSearch
            onLoadMoreData={() =>
              onGetMorePhysicians(ProviderRoleTypes.physician)
            }
            onSearch={(val) =>
              onSearchPhysicians(val, ProviderRoleTypes.physician)
            }
            paginationLoading={paginationLoading}
            searchPlaceholder={t('searchSubordinates')}
            isLoading={isLoading}
          />
        </GridContainer>
      )}
      {!isMobile && isSubstitute && (
        <>
          <div
            className={`flex justify-between items-center w-full ${isMobile ? 'mt-6' : 'mt-10'} px-6`}
          >
            <div className='bg-borderColor h-[1px] w-full mr-[37.5px]' />
            <span className='font-exo2 font-normal text-base text-textSecondary-100 w-[300px]'>
              {t('subsSchedule')}
            </span>
            <div className='bg-borderColor h-[1px] w-full ml-[37.5px]' />
          </div>
          {getShiftDaysField()}
          {getSubstitutingForField()}
          {getShiftStartTimeField()}
          {getShiftEndTimeField()}
          {renderSummaryView()}
        </>
      )}
      {isMobile && (
        <>
          <GridContainer>
            <SubstituteToggleField
              updateIsSubstitute={(val) => {
                updateIsSubstitute(val);
                onHandleField(assignSubordinates.key, '');
              }}
              checked={isSubstitute}
            />
          </GridContainer>
          {isSubstitute && (
            <>
              {getShiftDaysField()}
              {getShiftStartTimeField()}
              {getShiftEndTimeField()}
              {renderSummaryView()}
            </>
          )}
          <GridContainer>
            <AdminToggleField
              updateIsAdmin={updateIsAdmin}
              isAdmin={isAdmin}
              isSubstitute={isSubstitute}
            />
          </GridContainer>
        </>
      )}
      <div className='mt-[250px]' />
    </Grid>
  );
};
