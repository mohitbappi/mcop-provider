import { Skeleton } from '@mui/material';

export default function TableLoading(props: {
  rowCount?: number;
  colCount?: number;
}) {
  const { rowCount = 4, colCount = 4 } = props;
  return (
    <div className='w-full'>
      <div className='overflow-x-auto'>
        <table className='min-w-full divide-y divide-gray-200'>
          <tbody className='divide-y'>
            {Array.from({ length: rowCount }).map((_, rowIndex) => (
              <tr key={rowIndex}>
                {Array.from({ length: colCount }).map((_, colIndex) => (
                  <td
                    key={colIndex}
                    className='px-6 py-4 whitespace-nowrap'
                  >
                    <Skeleton className='h-4 w-full' />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
