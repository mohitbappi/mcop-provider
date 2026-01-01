import React from 'react';
import Select, { SelectChangeEvent } from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import { styled } from '@mui/system';

const CustomSelect = styled(Select)(({ theme }) => ({
  ml: 4,
  p: 0,
  fontSize: '0.875rem',
  '&:before': { borderBottom: 'none' },
  '&:after': { borderBottom: 'none' },
  '& .MuiSelect-select': {
    padding: '8px 16px',
    backgroundColor: '#ffff',
    borderRadius: '4px',
    transition: 'background-color 0.3s ease',
  },

  '& .MuiSelect-icon': {
    top: 'calc(50% - 7px)',
    right: '10px',
    width: '14px',
    height: '14px',
    background: `url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3e%3cpath fill='none' d='M0 0h24v24H0z'/%3e%3cpath d='M7 10l5 5 5-5z' fill='black'/%3e%3c/svg%3e") no-repeat center center`,
    pointerEvents: 'none',
  },
}));

const CustomMenuItem = styled(MenuItem)(({ theme }) => ({
  '&.Mui-selected': {
    backgroundColor: '#0075FF', // Match the light blue background in the screenshot
    color: '#fffdfd',
  },
  '&.Mui-selected:hover': {
    backgroundColor: 'rgba(0,117,255,0.81)', // Slightly darker blue on hover
    color: '#fffdfd',
  },
}));

interface NotificationFilterProps {
  filter: string;
  handleFilterChange: (
    event: SelectChangeEvent<string>,
    child: React.ReactNode,
  ) => void;
}

interface FilterOption {
  type: string;
  value: string;
}

const NOTIFICATION_FILTERS_OPTIONS = [
  {
    type: 'ALL',
    value: 'All',
  },
  {
    type: 'UNREAD',
    value: 'Unread',
  },
  {
    type: 'READ',
    value: 'Read',
  },
  {
    type: 'CRITICAL',
    value: 'Critical',
  },
  {
    type: 'CHAT_REQUESTS',
    value: 'Chat requests',
  },
];
const NotificationFilter: React.FC<NotificationFilterProps> = ({
  filter,
  handleFilterChange,
}) => {
  return (
    <CustomSelect
      value={filter}
      onChange={handleFilterChange as any}
      displayEmpty
      disableUnderline
      variant='standard'
      MenuProps={{
        PaperProps: {
          style: {
            borderRadius: '4px',
            marginTop: '8px',
            boxShadow: '0px 4px 6px rgba(0, 0, 0, 0.1)', // Add shadow to the dropdown menu
          },
        },
      }}
    >
      {NOTIFICATION_FILTERS_OPTIONS?.map((item: any) => (
        <CustomMenuItem value={item.type}>{item.value}</CustomMenuItem>
      ))}
    </CustomSelect>
  );
};

export default NotificationFilter;
