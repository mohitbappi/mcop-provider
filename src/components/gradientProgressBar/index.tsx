const GradientProgressBar = ({
  value,
  className,
  maxValue = 14,
}: {
  value: number;
  className?: string;
  maxValue?: number;
}) => {
  const adjustedValue: number = value > maxValue ? maxValue : value;
  const currentProgress: number = (adjustedValue / maxValue) * 100;
  return (
    <div className={`w-full bg-borderColor h-1 ${className}`}>
      <div
        className='bg-gradient-to-r from-gradientColors-300 via-gradientColors-200 to-gradientColors-100 h-full'
        style={{ width: `${currentProgress}%` }}
      />
    </div>
  );
};

export { GradientProgressBar };
