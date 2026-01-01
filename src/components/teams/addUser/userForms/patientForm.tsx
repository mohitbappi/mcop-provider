import { Grid } from '@mui/material';
import {
  ContactNumberField,
  DobField,
  EmailField,
  FirstNameField,
  GenderField,
  LastNameField,
} from '@/components/teams/inputFields';
import { useSelector } from 'react-redux';
import { StoreType } from '@/lib/redux/store';
import { AddUserStateModel } from '@/lib/models/addUserStateModel';
import { PatientFormProps } from '@/lib/models/patientForm';
import { GridContainer } from '../gridContainer';
import { InputField } from '@/components/inputField';
import { useTranslations } from 'next-intl';
import { getSurgeryLocation, getSurgeryType } from '@/utils/addUserUtils';
import { DatePicker } from '@/components/datePicker';
import dayjs from 'dayjs';
import { useIsMobile } from '@/lib/appHooks/useIsMobile';
import { FormFields, ProviderRoleTypes } from '@/utils/enums';
import { CustomDropdown } from '@/components/customDropdown';
import { useEffect } from 'react';
import { Option } from '@/lib/models/customDropdown';

export const PatientForm = (props: PatientFormProps) => {
  const {
    onHandleField,
    onGetPhysicians,
    onGetMorePhysicians,
    onSearchPhysicians,
  } = props || {};
  let {
    firstName,
    lastName,
    gender,
    email,
    dob,
    contactNumber,
    emergencyContactName,
    emergencyContactNumber,
    surgeryType,
    surgeryLocation,
    surgeon,
    surgeryDate,
    userState,
  } = useSelector<StoreType, AddUserStateModel>(
    (state) => state.addUserReducer,
  );
  const { physicians, paginationLoading, isLoading } = userState || {};
  const t = useTranslations();
  const { isMobile } = useIsMobile();

  useEffect(() => {
    onGetPhysicians(ProviderRoleTypes.patient);
  }, []);

  const getSelectedSurgeryLocation = (): Option[] => {
    const surgeryLocations: Option[] = getSurgeryLocation(t, surgeryType.value);

    const selectedOption = surgeryLocations.find(
      // @ts-ignore
      (option) => option?.id === surgeryLocation.value,
    );

    return selectedOption ? [selectedOption] : [];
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
          minLength={2}
          maxLength={40}
          isRequired={true}
        />
      </GridContainer>
      <GridContainer>
        <LastNameField
          field={lastName}
          onHandleChange={onHandleField}
          minLength={2}
          maxLength={40}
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
          onHandleChange={(key: FormFields, value: string) => {
            onHandleField(key, value);
            onHandleField(surgeryDate.key, '');
          }}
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
        <InputField
          label={t('emergencyContactName')}
          onChange={(val: string) =>
            onHandleField(emergencyContactName.key, val)
          }
          value={emergencyContactName.value as string}
          errorMsg={emergencyContactName.errorMessage}
          maxLength={40}
          minLength={2}
          isRequired={true}
        />
      </GridContainer>
      <GridContainer>
        <InputField
          label={t('emergencyContactNumber')}
          onChange={(val: string) =>
            onHandleField(emergencyContactNumber.key, val)
          }
          value={emergencyContactNumber.value as string}
          errorMsg={emergencyContactNumber.errorMessage}
          type='tel'
          isPhoneField
          isRequired={true}
        />
      </GridContainer>
      <GridContainer>
        <CustomDropdown
          label={t('surgeryType')}
          errorMsg={surgeryType.errorMessage}
          options={getSurgeryType(t)}
          onSelectOption={(value: Option[]) => {
            onHandleField(surgeryType.key, value?.[0]?.id);
            onHandleField(surgeryLocation.key, '');
          }}
          isRequired={true}
        />
      </GridContainer>
      <GridContainer>
        <CustomDropdown
          label={t('surgeryLocation')}
          defaultValues={getSelectedSurgeryLocation()}
          errorMsg={surgeryLocation.errorMessage}
          options={getSurgeryLocation(t, surgeryType.value)}
          onSelectOption={(value: Option[]) => {
            onHandleField(surgeryLocation.key, value?.[0]?.id);
          }}
          disabled={!surgeryType.value}
          isRequired={true}
        />
      </GridContainer>
      <GridContainer>
        <CustomDropdown
          label={t('surgeon')}
          errorMsg={surgeon.errorMessage}
          options={physicians}
          onSelectOption={(value: Option[]) =>
            onHandleField(surgeon.key, value?.[0]?.id)
          }
          hasIcon
          hasSearch
          onLoadMoreData={() => onGetMorePhysicians(ProviderRoleTypes.patient)}
          onSearch={(val) => onSearchPhysicians(val, ProviderRoleTypes.patient)}
          paginationLoading={paginationLoading}
          searchPlaceholder={t('searchSurgeon')}
          isLoading={isLoading}
          isRequired={true}
        />
      </GridContainer>
      <GridContainer>
        <DatePicker
          label={t('dateOfSurgery')}
          errorMsg={surgeryDate.errorMessage}
          disabled={!dob.value}
          minDate={dayjs(dob.value)}
          onChangeDate={(date: string) => {
            if (dayjs(date) >= dayjs(dob.value)) {
              onHandleField(surgeryDate.key, date);
            } else {
              onHandleField(surgeryDate.key, '');
            }
          }}
          defaultValue={surgeryDate.value ? dayjs(surgeryDate.value) : null}
          maxDate={dayjs().add(12, 'month')}
          isRequired={true}
        />
      </GridContainer>
      <div className='mt-[350px]' />
    </Grid>
  );
};
