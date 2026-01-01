import { getPainScoreText } from '@/utils/helpers';

export const PainStatusCell = ({
  painAvg,
  t,
}: {
  painAvg: number | undefined | null;
  t: any;
}) => {
  if (!painAvg) {
    return <span>-</span>;
  }
  let colorClass = 'bg-green-200';

  painAvg = Math.ceil(painAvg);
  if (painAvg > 70) {
    colorClass = 'bg-red-100';
  } else if (painAvg > 35) {
    colorClass = 'bg-yellow-100';
  }

  const painScoreText: string = getPainScoreText(painAvg ?? 1, t);

  return (
    <div className='flex items-center'>
      <div className={`w-2 h-2 rounded-full ${colorClass} mr-2`} />
      <span className='font-exo2 text-base font-normal text-textPrimary-100'>
        {painScoreText}
      </span>
    </div>
  );
};
