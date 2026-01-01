export const PersonalDetail = (props: any) => {
  const { label, value, className } = props;
  return (
    <div className={`flex items-center mb-4 ${className}`}>
      <span className='font-exo2 text-sm font-medium text-textSecondary-100 mr-3'>
        {label}
      </span>
      <span className='font-exo2 text-normal sm:text-xl font-bold text-textPrimary-100'>
        {value}
      </span>
    </div>
  );
};
