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
import { GridContainer } from '../gridContainer';
import { useTranslations } from 'next-intl';
import { PocFormProps } from '@/lib/models/pocForm';
import { useIsMobile } from '@/lib/appHooks/useIsMobile';
import { CustomDropdown } from '@/components/customDropdown';
import { useEffect } from 'react';
import { Option } from '@/lib/models/customDropdown';
import { ProviderRoleTypes } from '@/utils/enums';

export const PocForm = (props: PocFormProps) => {
  const {
    onHandleField,
    onGetPhysicians,
    onGetMorePhysicians,
    onGetPatients,
    onGetMorePatients,
    onSearchPatients,
    onSearchPhysicians,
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
    pocAssignedUnder,
  } = useSelector<StoreType, AddUserStateModel>(
    (state) => state.addUserReducer,
  );
  const {
    patientsList,
    patientsPaginationLoading,
    physicians,
    paginationLoading,
    isLoading,
  } = userState || {};
  const t = useTranslations();
  const { isMobile } = useIsMobile();

  useEffect(() => {
    onGetPatients();
    onGetPhysicians(ProviderRoleTypes.poc);
  }, []);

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
          label={t('assignPatients')}
          errorMsg={assignPatients.errorMessage}
          options={patientsList}
          onSelectOption={(value: Option[]) => {
            const val = value;
            onHandleField(assignPatients.key, val.map((e) => e.id).join(','));
          }}
          hasIcon
          hasSearch
          onLoadMoreData={onGetMorePatients}
          onSearch={onSearchPatients}
          multiselect
          showCount
          paginationLoading={patientsPaginationLoading}
          searchPlaceholder={t('searchPatients')}
          isLoading={isLoading}
        />
      </GridContainer>
      <GridContainer>
        <CustomDropdown
          label={t('pocAssignedUnder')}
          errorMsg={pocAssignedUnder.errorMessage}
          options={physicians}
          onSelectOption={(value: Option[]) => {
            const val = value;
            onHandleField(pocAssignedUnder.key, val.map((e) => e.id).join(','));
          }}
          hasIcon
          hasSearch
          multiselect
          showCount
          onLoadMoreData={() => onGetMorePhysicians(ProviderRoleTypes.poc)}
          onSearch={(val) => onSearchPhysicians(val, ProviderRoleTypes.poc)}
          paginationLoading={paginationLoading}
          searchPlaceholder={t('searchPhysician')}
          isLoading={isLoading}
          isRequired={true}
        />
      </GridContainer>
      <div className='mt-[350px]' />
    </Grid>
  );
};
