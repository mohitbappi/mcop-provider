import { useTranslations } from 'next-intl';
import PatientAnalyticsGraph from './patientAnalyticsGraph';
import { GraphRightPaneProps } from '@/lib/models/graphModel';

export const GraphRightPane = (props: GraphRightPaneProps) => {
  const t = useTranslations();
  const {
    graphData,
    isRefreshing,
    patientName,
    selectedIndex,
    recordType,
    surgeryDate,
    treatmentKey,
    graphLoading
  } = props;

  return (
    <>
      <div className='flex flex-col border-solid border-[1px] border-borderColor rounded-lg ml-0 md:ml-[21px] w-full'>
        <div className='flex justify-start border-solid border-borderColor border-l-0 border-t-0 border-r-0 border-b-[1px] xs:pl-[20px] pl-[53px] pt-[23px] pb-8'>
          <span className='font-exo2 font-medium text-base text-textSecondary-100'>
            {`${t('avg')} ${selectedIndex} ${t('indextrend')}`}
          </span>
        </div>
        <PatientAnalyticsGraph
          graphData={graphData}
          isRefreshing={isRefreshing}
          patientName={patientName}
          selectedIndex={selectedIndex}
          recordType={recordType}
          surgeryDate={surgeryDate}
          treatmentKey={treatmentKey}
          graphLoading={graphLoading}
        />
      </div>
    </>
  );
};
