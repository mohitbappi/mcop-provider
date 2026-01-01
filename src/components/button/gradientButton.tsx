import { useIsMobile, useIsTablet } from '@/lib/appHooks/useIsMobile';
import { ButtonProps } from '@/lib/models/button';
import { CircularProgress } from '@mui/material';
import MuiButton from '@mui/material/Button';

export const GradientButton = ({
  label,
  className,
  onClick,
  endIcon,
  size,
  startIcon,
  buttonBorder = 'rounded-lg',
  type,
  'data-state': dataState,
  loading = false,
  bgColor = 'bg-gradient-to-r from-blue-200 to-blue-100',
  disabled = false,
  width = 'w-full',
  text = 'text-base',
}: ButtonProps) => {
  const { isMobile } = useIsMobile();
  const { isTablet } = useIsTablet();

  return (
    <MuiButton
      size={size}
      disabled={loading || disabled}
      variant='contained'
      className={`${isMobile || isTablet ? `${width} sm:py-4` : loading ? 'py-4 px-8' : 'p-4 xs:p-2'} ${buttonBorder} ${text} font-exo2 normal-case font-bold text-white ${bgColor} ${className} ${disabled && 'opacity-40'}`}
      onClick={onClick}
      type={type}
      startIcon={startIcon}
      endIcon={endIcon}
      data-state={dataState}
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
