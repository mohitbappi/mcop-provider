import { ColumnDef } from '@tanstack/react-table';
import { NameCell } from '@/components/teams/cells/nameCell';
import { ColumnSize } from '@/utils/enums';
import { ParsedPhysicians } from '@/lib/models/physiciansWithStatsModel';

export const physicianColumns = (t: any): ColumnDef<ParsedPhysicians>[] => {
  return [
    {
      id: 'physician_name',
      header: t('name'),
      enableSorting: true,
      size: ColumnSize.L,
      enableHiding: false,
      cell: ({ row }) => {
        const providersName: string = row.original?.fullName;

        return (
          <NameCell
            title={providersName}
            subTitle={row.original?.practice ?? ''}
            imgUrl={row.original?.profileImage}
          />
        );
      },
    },
    {
      id: 'recovery_score',
      header: t('recovery'),
      enableSorting: true,
      size: ColumnSize.XS,
      cell: ({ row }) => {
        return `${row.original?.recovery ?? 0}%`;
      },
    },
    {
      id: 'pain_score',
      header: t('pain'),
      enableSorting: true,
      size: ColumnSize.XS,
      cell: ({ row }) => {
        return `${row.original?.pain ?? 0}%`;
      },
    },
    {
      id: 'medication_score',
      header: t('medication'),
      enableSorting: true,
      size: ColumnSize.XS,
      cell: ({ row }) => {
        return `${row.original?.medication ?? 0}%`;
      },
    },
    {
      id: 'activity_score',
      header: t('activity'),
      enableSorting: true,
      size: ColumnSize.XS,
      cell: ({ row }) => {
        return `${row.original?.activity ?? 0}%`;
      },
    },
    {
      id: 'diet_score',
      header: t('diet'),
      enableSorting: true,
      size: ColumnSize.XS,
      cell: ({ row }) => {
        return `${row.original?.diet ?? 0}%`;
      },
    },
    {
      id: 'sleep_score',
      header: t('sleep'),
      enableSorting: true,
      size: ColumnSize.XS,
      cell: ({ row }) => {
        return `${row.original?.sleep ?? 0}%`;
      },
    },
  ];
};
