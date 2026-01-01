'use client';
import { useState, MouseEvent } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import { Button } from '@/components/button';
import Image from 'next/image';
import { homeIcSingleArrow } from '../../../../public/assets/images';
import { ProfileState } from '@/utils/enums';
import { capitalizeFirstLetter, hasPermissions } from '@/utils/helpers';
import { OptionData } from '@/lib/models/statusSelector';
import { setProfileState } from '@/lib/redux/teamsManagementSlice/teamsManagementSlice';
import { TeamsManagementStateModel } from '@/lib/models/teamsManagementReduxModels';
import { StoreType } from '@/lib/redux/store';
import { useTranslations } from 'next-intl';
import { GlobalStateModel } from '@/lib/models/globalStateModel';

const options: Array<OptionData> = [
  {
    value: ProfileState.active,
    label: capitalizeFirstLetter(ProfileState.active),
  },
  {
    value: ProfileState.pending,
    label: capitalizeFirstLetter(ProfileState.pending),
  },
];

export const StatusSelector = () => {
  const translation = useTranslations();
  const dispatch = useDispatch();
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const { profileState } = useSelector<StoreType, TeamsManagementStateModel>(
    (state) => state.teamsManagementReducer,
  );
  const open = Boolean(anchorEl);

  const { userData, rolesConfig } = useSelector<StoreType, GlobalStateModel>(
    (state) => state.globalReducer,
  );

  const allOptions: Array<OptionData> = [
    {
      value: ProfileState.active,
      label: capitalizeFirstLetter(ProfileState.active),
      permissionKey: 'activeUsersTM',
    },
    {
      value: ProfileState.pending,
      label: capitalizeFirstLetter(ProfileState.pending),
      permissionKey: 'pendingUsersTM',
    },
  ];

  const options = allOptions.filter((option) =>
    hasPermissions(userData?.role, option.permissionKey ?? '', rolesConfig),
  );

  const handleClick = (event: MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = (option?: OptionData) => {
    if (option) {
      dispatch(
        setProfileState({ selectedProfileState: option.value, translation }),
      );
    }
    setAnchorEl(null);
  };

  return (
    <>
      <Button
        variant='text'
        data-state={open ? 'active' : ''}
        className='h-6 data-[state=active]:bg-white p-0'
        label={
          <Image
            className={`h-6 w-6 xs:h-[18.5px] xs:w-[18.5px] transform ${open ? 'mt-1.5' : 'rotate-180'}`}
            src={homeIcSingleArrow}
            alt='homeIcSingleArrow'
          />
        }
        onClick={handleClick}
      />
      <Menu
        anchorEl={anchorEl}
        open={open}
        onClose={() => handleClose()}
        PaperProps={{
          className: 'shadow-2xl w-[125px] h-auto px-2 mt-2',
        }}
      >
        {options.map((option) => (
          <MenuItem
            key={option.value}
            selected={option.value === profileState}
            onClick={() => handleClose(option)}
            className={`font-exo2 font-normal text-sm text-textPrimary-100 px-2 py-1 rounded mt-1 ${
              option.value === profileState
                ? 'bg-blue-500 text-white hover:bg-blue-500'
                : 'hover:bg-backgroundColor'
            }`}
          >
            {option.label}
          </MenuItem>
        ))}
      </Menu>
    </>
  );
};
