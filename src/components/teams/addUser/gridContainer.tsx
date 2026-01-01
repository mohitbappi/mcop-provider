import { GridContainerProps } from '@/lib/models/gridContainer';
import { Grid } from '@mui/material';

export const GridContainer = (props: GridContainerProps) => {
  const { children } = props || {};

  return (
    <Grid
      item
      xs={12}
      sm={12}
      md={6}
      lg={6}
    >
      {children}
    </Grid>
  );
};
