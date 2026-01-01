import { InputField } from '@/components/inputField';
import { FieldProps } from '@/lib/models/field';
import { min } from 'lodash';
import { useTranslations } from 'next-intl';

export const LastNameField = (props: FieldProps) => {
  const { field, width, disabled, onHandleChange, maxLength, minLength, isRequired=false } = props || {};
  const t = useTranslations();

  return (
    <InputField
      label={t('lastName')}
      disabled={disabled}
      width={width}
      onChange={(val: string) => onHandleChange(field.key, val)}
      value={field.value as string}
      errorMsg={field.errorMessage}
      maxLength={maxLength}
      minLength={minLength}
      isRequired={isRequired}
    />
  );
};
