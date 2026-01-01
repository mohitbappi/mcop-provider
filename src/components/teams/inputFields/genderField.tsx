import { CustomDropdown } from '@/components/customDropdown';
import { Option } from '@/lib/models/customDropdown';
import { FieldProps } from '@/lib/models/field';
import { getGenders } from '@/utils/addUserUtils';
import { useTranslations } from 'next-intl';

interface GenderFieldProps extends FieldProps {
  selectedValues?: Option[];
}

export const GenderField = (props: GenderFieldProps) => {
  const {
    field,
    width,
    disabled,
    selectedValues = undefined,
    onHandleChange,
    isRequired=false
  } = props || {};
  const t = useTranslations();

  return (
    <CustomDropdown
      width={width}
      label={t('gender')}
      disabled={disabled}
      defaultValues={selectedValues ?? []}
      errorMsg={field.errorMessage}
      options={getGenders(t)}
      onSelectOption={(value: Option[]) =>
        onHandleChange(field.key, value?.[0]?.id)
      }
      isRequired={isRequired}
    />
  );
};
