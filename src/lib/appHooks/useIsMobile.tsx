import { useMediaQuery } from '@mui/material';

export const useIsMobile = () => {
  const isMobile = useMediaQuery('(max-width:767px)');

  return { isMobile };
};

export const useIsTablet = () => {
  const isTablet = useMediaQuery('(min-width:768px) and (max-width:1024px)');

  return { isTablet };
};

export const useIsSmallDesktop = () => {
  const isSmallDesktop = useMediaQuery(
    '(min-width:1025px) and (max-width:1439px)',
  );

  return { isSmallDesktop };
};
