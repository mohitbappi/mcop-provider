import { icRecoveryDown, icRecoveryUp } from '../../../../public/assets/images';
import Image from 'next/image';
import { useIsMobile } from '@/lib/appHooks/useIsMobile';

const RecoveryScoreCell = ({
  trajectoryScore,
  lastTrajectoryScore,
}: {
  trajectoryScore: number;
  lastTrajectoryScore: number;
}) => {
  const { isMobile } = useIsMobile();
  if (!trajectoryScore) {
    return <div className='xs:text-center'>-</div>;
  }

  return (
    <div className='flex items-center space-x-1'>
      <span className='font-exo2 text-base xs:text-[12px] font-normal text-textPrimary-100'>
        {trajectoryScore}%
      </span>
      <Image
        src={
          trajectoryScore > lastTrajectoryScore ? icRecoveryUp : icRecoveryDown
        }
        width={isMobile ? 14 : 16}
        height={isMobile ? 14 : 16}
        alt='icRecovery'
      />
    </div>
  );
};

export { RecoveryScoreCell };
