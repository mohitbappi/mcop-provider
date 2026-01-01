import { Button } from '@/components/button';
import { ActionButtonsGroupProps } from '@/lib/models/actionButtonsGroup';
import Image from 'next/image';
import { verticalEllipsesGrey, verticalEllipsesIcon } from '../../../public/assets/images';
import { PopupMenu } from '@/components/popupMenu';
import { useRouter } from 'next/navigation';
import { Tooltip } from '@mui/material';

export const ActionButtonsGroup = ({
  elements,
  className = 'space-x-8 xs:space-x-4',
}: ActionButtonsGroupProps) => {
  const router = useRouter();

  return (
    <div
      className={`flex items-center ${className}`}
      onClick={(e) => e.stopPropagation()}
    >
      {elements.map((item, index) =>
        (item.icon === verticalEllipsesIcon || item.icon === verticalEllipsesGrey) ? (
          <PopupMenu
            key={index}
            showSelected={false}
            onSelectValue={(val) => {
              item.onClickOption?.(val.value);
              if (!!val.navigateTo) {
                router.push(val?.navigateTo ?? '');
              } else if (val.onClick) {
                val.onClick();
              }
            }}
            options={item.options ?? []}
          >
            <Image
              className={`hover:bg-secondary-100 p-1 h-8 w-8 xs:h-6 xs:w-6 mt-2 rounded-lg xs:mr-2 `}
              src={item.icon}
              alt='icon'
              width={2}
              height={2}
            />
          </PopupMenu>
        ) : (
          <Button
            key={index}
            className={`h-6 w-6 xs:h-4 xs:w-4 ${item.className}`}
            variant='text'
            onClick={item.disabled ? () => {} : item.onClick} // Disable click if the button is disabled
            label={
              !!item.tooltipTitle ? (
                <Tooltip
                  title={item.tooltipTitle}
                  arrow
                  placement='top-start'
                  slotProps={{
                    tooltip: {
                      className:
                        'font-exo2 text-white text-xs font-medium bg-black rounded-lg px-2 py-3',
                    },
                  }}
                >
                  <Image
                    src={item.icon}
                    alt={item.alt}
                    className={`${
                      item.size ?? 'h-6 w-6 xs:h-4 xs:w-4'
                    } ${item.disabled ? 'opacity-50 cursor-not-allowed' : ''}`} // Apply disabled styles
                  />
                </Tooltip>
              ) : (
                <Image
                  src={item.icon}
                  alt={item.alt}
                  className={`${
                    item.size ?? 'h-6 w-6 xs:h-4 xs:w-4'
                  } ${item.disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
                />
              )
            }
          />
        ),
      )}
    </div>
  );
};
