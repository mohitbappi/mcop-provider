import { InputField } from '@/components/inputField';
import { FieldProps } from '@/lib/models/field';
import { useTranslations } from 'next-intl';

export const FirstNameField = (props: FieldProps) => {
  const { field, width, disabled, onHandleChange, maxLength, minLength, isRequired=false } = props || {};
  const t = useTranslations();

  return (
    <InputField
      label={t('firstName')}
      width={width}
      disabled={disabled}
      onChange={(val: string) => onHandleChange(field.key, val)}
      value={field.value as string}
      errorMsg={field.errorMessage}
      maxLength={maxLength}
      minLength={minLength}
      isRequired={isRequired}
    />
  );
};
