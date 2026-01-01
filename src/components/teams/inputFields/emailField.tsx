import { InputField } from '@/components/inputField';
import { FieldProps } from '@/lib/models/field';
import { useTranslations } from 'next-intl';

export const EmailField = (props: FieldProps) => {
  const { field, width, disabled, onHandleChange, maxLength, isRequired=false } = props || {};
  const t = useTranslations();

  return (
    <InputField
      label={t('email')}
      disabled={disabled}
      width={width}
      onChange={(val: string) => onHandleChange(field.key, val)}
      value={field.value as string}
      errorMsg={field.errorMessage}
      type='email'
      maxLength={maxLength}
      isRequired={isRequired}
    />
  );
};
