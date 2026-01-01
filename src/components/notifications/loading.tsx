import {
  ListItem,
  ListItemAvatar,
  ListItemText,
  Skeleton,
} from '@mui/material';

export function Loading() {
  return Array.from(new Array(5)).map((_, index) => (
    <ListItem
      key={index}
      className='flex flex-row border-b items-start justify-center p-2'
    >
      <ListItemAvatar>
        <Skeleton
          variant='circular'
          width={40}
          height={40}
        />
      </ListItemAvatar>
      <ListItemText
        primary={<Skeleton width='80%' />}
        secondary={<Skeleton width='60%' />}
      />
      <Skeleton
        variant='rectangular'
        width={24}
        height={24}
      />
    </ListItem>
  ));
}
