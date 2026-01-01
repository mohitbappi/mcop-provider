import { ButtonProps } from './button';

export interface SuccessProps {
  animFile: any;
  successMsg: string;
  successDesc?: string;
  primaryCtaTitle?: string;
  onClickPrimaryCta?: Function;
  msgWidth?: string;
  primaryCtaProps?: ButtonProps;
  secondaryCtaTitle?: string;
  secondaryCtaClick?: Function;
}
