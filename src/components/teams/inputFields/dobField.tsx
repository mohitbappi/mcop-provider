import { DatePicker } from '@/components/datePicker';
import { FieldProps } from '@/lib/models/field';
import { Dayjs } from 'dayjs';
import { useTranslations } from 'next-intl';

export interface DobFieldProps extends FieldProps {
  defaultValue?: Dayjs | null;
}

export const DobField = (props: DobFieldProps) => {
  const { field, defaultValue, disabled, onHandleChange, width, isRequired=false } = props || {};
  const t = useTranslations();

  return (
    <DatePicker
      label={t('dateOfBirth')}
      disabled={disabled}
      defaultValue={defaultValue}
      errorMsg={field.errorMessage}
      width={width}
      onChangeDate={(date: string) => onHandleChange(field.key, date)}
      isRequired={isRequired}
    />
  );
};
