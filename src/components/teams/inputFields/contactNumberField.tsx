import { InputField } from '@/components/inputField';
import { FieldProps } from '@/lib/models/field';
import { useTranslations } from 'next-intl';

export const ContactNumberField = (props: FieldProps) => {
  const { field, width, disabled, onHandleChange, isRequired=false } = props || {};
  const t = useTranslations();

  return (
    <InputField
      label={t('contactNumber')}
      width={width}
      disabled={disabled}
      onChange={(val: string) => onHandleChange(field.key, val)}
      value={field.value as string}
      errorMsg={field.errorMessage}
      type='tel'
      isPhoneField
      isRequired={isRequired}
    />
  );
};
