import { FormFields } from "@/utils/enums";
import { Option } from "./dropdown";

export interface FormFieldModel {
  value: string;
  errorMessage: string;
  key: FormFields;
}
