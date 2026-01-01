export interface ButtonProps {
  label: React.ReactNode;
  className?: string;
  onClick: React.MouseEventHandler<HTMLButtonElement | HTMLAnchorElement>;
  'data-state'?: 'active' | 'disabled' | '';
  endIcon?: React.ReactNode;
  startIcon?: React.ReactNode;
  variant?: 'outlined' | 'contained' | 'text';
  color?: 'inherit' | 'primary' | 'secondary' | 'success' | 'error';
  type?: 'button' | 'submit' | 'reset';
  loading?: boolean;
  disabled?: boolean;
  bgColor?: string;
  textColor?: string;
  rounded?: 'rounded-lg' | 'rounded-full';
  size?: 'small' | 'medium' | 'large';
  buttonBorder?: string;
  width?: string;
  text?: string;
}
