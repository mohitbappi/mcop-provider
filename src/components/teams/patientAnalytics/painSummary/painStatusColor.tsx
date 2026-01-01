export enum FigureType {
  'dot',
  'bar',
}

interface PainStatusColorProps {
  painValue: number;
  type?: FigureType;
  className?: string;
}

export const PainStatusColor = (props: PainStatusColorProps) => {
  const { painValue, type = FigureType.dot, className = '' } = props || {};

  const getColor = (painValue: number) => {
    switch (painValue) {
      case 1:
        return 'bg-green-100';
      case 2:
        return 'bg-yellow-100';
      case 3:
        return 'bg-red-200';
      default:
        return 'bg-gray-500';
    }
  };

  const getWidth = (painValue: number) => {
    switch (painValue) {
      case 1:
        return 'lg:w-[400px] md:w-[400px] sm:w-[164px] xs:w-[40px]';
      case 2:
        return 'lg:w-[346px] md:w-[346px] sm:w-[270px] xs:w-[65px]';
      case 3:
        return 'lg:w-[592px] md:w-[592px] sm:w-[390px] xs:w-[90px]';
      default:
        return 'lg:w-[164px] md:w-[264px] sm:w-[164px] xs:w-[40px]';
    }
  };

  const colorClass = getColor(painValue);
  const widthClass = getWidth(painValue);

  return (
    <>
      {type === FigureType.dot && (
        <div
          className={`w-[9px] h-[9px] rounded-full ${colorClass} ${className}`}
        ></div>
      )}
      {type === FigureType.bar && (
        <div
          className={`h-[5px] rounded-full ${colorClass} ${widthClass} ${className}`}
        ></div>
      )}
    </>
  );
};
