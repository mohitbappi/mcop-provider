import { ButtonProps } from '@/lib/models/button';
import { CircularProgress } from '@mui/material';
import MuiButton from '@mui/material/Button';

export const Button = ({
  label,
  className,
  onClick,
  endIcon,
  startIcon,
  variant,
  type,
  disabled,
  rounded = 'rounded-lg',
  'data-state': dataState,
  loading,
  textColor = 'text-textPrimary-100',
}: ButtonProps) => {
  const variantsClass: Record<'outlined' | 'contained' | 'text', string> = {
    outlined: `font-exo2 text-base font-normal
               normal-case border-borderColor ${rounded}
                min-w-0 p-4
               data-[state=active]:ring data-[state=active]:ring-1
               data-[state=active]:text-blue-100 data-[state=active]:font-medium
               hover:border-borderColor ${textColor} ${className}`,
    text: `font-exo2 text-base font-normal normal-case
          text-textPrimary-100 min-w-0 xs:p-0 ${rounded} ${className ? `${className}` : 'p-4'}`,
    contained: `font-exo2 text-base font-normal normal-case
                min-w-0 p-4 ${textColor} ${rounded} ${className}`,
  };

  return (
    <MuiButton
      variant={variant}
      onClick={onClick}
      data-state={dataState}
      className={`${variantsClass[variant ?? 'contained']}`}
      endIcon={endIcon}
      startIcon={startIcon}
      sx={{
        '&:disabled': {
          opacity: 0.3,
          cursor: 'not-allowed',
          pointerEvents: 'all !important',
          '&:hover': {
            backgroundColor: 'inherit',
            color: 'inherit',
            borderColor: 'inherit',
          },
        },
      }}
      type={type}
      disabled={disabled || loading}
    >
      {loading ? (
        <CircularProgress
          size={30}
          color='info'
        />
      ) : (
        label
      )}
    </MuiButton>
  );
};
