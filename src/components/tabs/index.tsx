import { FC, SyntheticEvent, useEffect, useState } from 'react';
import { Tabs as MuiTabs } from '@mui/material';
import Tab from '@mui/material/Tab';
import { TabsProps } from '@/lib/models/tabs';
import { useIsMobile, useIsSmallDesktop } from '@/lib/appHooks/useIsMobile';

export const Tabs: FC<TabsProps<any>> = ({
  tabsData,
  onValueChange,
  defaultValue,
  disabled = false,
  fixedWidth = false,
  className,
  variant = 'scrollable',
  tabClassName,
  customWidth,
  altWidth,
}) => {
  const [value, setValue] = useState(defaultValue);
  const { isMobile } = useIsMobile();
  const { isSmallDesktop } = useIsSmallDesktop();

  const tabWidth =
    typeof tabClassName === 'number' ? `${100 / tabClassName}%` : undefined;
  const computedTabClassName =
    typeof tabClassName === 'string' ? tabClassName : '';

  useEffect(() => {
    setValue(defaultValue);
  }, [defaultValue]);

  const handleChange: (
    event: SyntheticEvent<Element, Event>,
    value: any,
  ) => void = (event: SyntheticEvent, newValue: string) => {
    if (disabled) {
      return;
    }

    setValue(newValue);
    onValueChange?.(event, newValue);
  };

  function getMuiTabs() {
    return (
      <MuiTabs
        value={value}
        scrollButtons={false}
        variant={variant}
        sx={{ minHeight: '32px' }}
        onChange={handleChange}
        className={`flex flex-row min-w-100 ${isMobile && 'bg-textSecondary-100/5 border-solid border-textSecondary-100/20 border-[1px] rounded-lg'} ${disabled && 'pointer-events-none cursor-not-allowed'} ${className}`}
        TabIndicatorProps={{
          className: 'bg-transparent',
        }}
      >
        {tabsData?.map((tab, index) => (
          <Tab
          key={index}
          label={tab.label}
          value={tab.value}
          sx={{ minHeight: '28px', width: tabWidth }}
          id={`tab-${index}`}
          aria-controls={`tabpanel-${index}`}
          data-state={tab?.value == value ? 'active' : ''}
          className={`
            ${disabled && 'pointer-events-none cursor-not-allowed'}
            font-exo2 
            ${isMobile ? `text-[13px] ${computedTabClassName}` : isSmallDesktop ? 'text-xs' : 'text-base'}
            normal-case m-1 font-normal 
            ${isMobile ? 'p-1' : isSmallDesktop ? 'p-2' : 'p-4'}
            ${customWidth ? customWidth : ' xs:w-32'}
            ${altWidth ? altWidth : 'xs:w-24 w-40'} 
            sm:min-w-36 md:min-w-36
            text-textPrimary-100 border-none
            data-[state=active]:outline data-[state=active]:outline-1 
            rounded-[8px] data-[state=active]:bg-blue-100/10 
            data-[state=active]:text-blue-100 data-[state=active]:outline-blue-100
            data-[state=active]:font-bold
          `}
        />
        ))}
      </MuiTabs>
    );
  }

  if (fixedWidth) {
    return <div className='flex flex-col'>{getMuiTabs()}</div>;
  }
  return getMuiTabs();
};
