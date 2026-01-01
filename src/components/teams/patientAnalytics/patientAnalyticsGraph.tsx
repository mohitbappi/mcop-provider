import React, { useEffect, useRef, useState } from 'react';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import AppColors from '@/lib/theme/appColors';
import { RadioButton } from '@/components/radioButton';
import { useDispatch } from 'react-redux';
import {
  onRefreshPatientAnalyticsGraph,
  setRecordType,
} from '@/lib/redux/patientAnalyticsSlice/patientAnalyticsSlice';
import { PatientAnalyticsGraphProps } from '@/lib/models/graphModel';
import { formatLastUpdatedTime, getDateFormattedFromString, getFirstName } from '@/utils/helpers';
import {
  PainSummaryModal,
  PainSummaryModalRefProps,
} from './painSummary/painSummaryModal';
import { useTranslations } from 'next-intl';
import { GraphRecordType, HealthParameterType } from '@/utils/enums';
import dayjs from 'dayjs';
import ReactDOM from 'react-dom';
import Image from 'next/image';
import { refreshIcon } from '../../../../public/assets/images';
import { CircularProgress } from '@mui/material';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
);

const plugin = {
  id: 'plugin',
  beforeInit(chart: any) {
    const originalFit = chart.legend.fit;
    chart.legend.fit = function fit() {
      originalFit.bind(chart.legend)();
      this.height += 40;
    };
  },
};

const PatientAnalyticsGraph = (props: PatientAnalyticsGraphProps) => {
  const {
    graphData,
    isRefreshing,
    patientName,
    selectedIndex,
    recordType,
    treatmentKey,
    surgeryDate,
    graphLoading,
  } = props || {};
  const dispatch = useDispatch();
  const t = useTranslations();
  const scoreIndex = `${selectedIndex}Score`;
  const firstName = getFirstName(patientName);
  const modalRef = useRef<PainSummaryModalRefProps>(null);

  useEffect(() => {
    return () => {
      let tooltipEl = document.getElementById('chartjs-tooltip');
      if (tooltipEl) {
        tooltipEl.style.display = 'none';
      }
    };
  }, []);

  const onChange = (value: string) => {
    dispatch(setRecordType({ recordType: value }));
  };

  const processChartData = (data: any = [], label: string, color: string) => {
    return {
      label: label,
      data: data.map((item: any) => parseFloat(item[scoreIndex])),
      borderColor: color,
      backgroundColor: color,
      fill: false,
      pointStyle: 'circle',
      tension: 0,
      pointHoverRadius: 5,
      pointRadius: 3,
    };
  };

  const patientChartData = processChartData(
    graphData?.patientData,
    `${firstName}'s`,
    AppColors.yellow,
  );
  const clinicChartData = processChartData(
    graphData?.clinicData,
    t('clinicAvg'),
    AppColors.lightBlue,
  );

  const labels =
    graphData?.patientData?.map((item: any) => item.timePeriod) || [];

  const chartData = {
    labels: labels,
    datasets: [clinicChartData, patientChartData],
  };

  const externalTooltipHandler = (context: any) => {
    const { chart, tooltip } = context;
    const { formattedValue, dataIndex } = tooltip?.dataPoints?.[0] || {};
    let tooltipEl = document.getElementById('chartjs-tooltip');

    if (tooltip.opacity === 0) {
      if (tooltipEl) {
        tooltipEl.style.display = 'none';
      }
      return;
    }

    if (!tooltipEl) {
      tooltipEl = document.createElement('div');
      tooltipEl.id = 'chartjs-tooltip';
      document.body.appendChild(tooltipEl);
    }

    if (tooltip.body) {
      let timestamp;
      if (recordType === GraphRecordType.daily) {
        timestamp =
          dayjs(surgeryDate * 1000)
            .add(dataIndex + 1, 'day')
            .valueOf() / 1000;
      }
      const date = getDateFormattedFromString(
        timestamp ?? '',
        'MMM DD',
        false,
        true,
      );
      const recordDate = getDateFormattedFromString(
        timestamp ?? '',
        'YYYY-MM-DD',
        false,
        true,
      );

      ReactDOM.render(
        <div
          className='flex shadow-tooltip mb-[5px] items-center flex-col bg-white px-4 py-2 rounded-lg border-solid border-[1px] border-borderColor'
          onMouseEnter={() => {
            let tooltipEl = document.getElementById('chartjs-tooltip');
            if (tooltipEl) {
              tooltipEl.style.display = 'block';
            }
          }}
          onMouseLeave={() => {
            let tooltipEl = document.getElementById('chartjs-tooltip');
            if (tooltipEl) {
              tooltipEl.style.display = 'none';
            }
          }}
        >
          <span className='font-exo2 text-textSecondary-100 font-medium text-base'>
            {recordType === GraphRecordType.daily
              ? date
              : `Week ${dataIndex + 1}`}
          </span>
          <span className='font-exo2 text-textPrimary-100 font-bold text-[13px]'>
            {`${formattedValue}%`}
          </span>
          {selectedIndex === HealthParameterType.pain &&
            recordType === GraphRecordType.daily && (
              <span
                onClick={() => modalRef.current?.openModal(recordDate)}
                className='font-normal text-blue-100 cursor-pointer font-exo2 text-sm mt-1'
              >
                {t('viewSummary')}
              </span>
            )}
          <div className='tooltip-caret' />
        </div>,
        tooltipEl,
      );
    }

    const position = chart.canvas.getBoundingClientRect();
    tooltipEl.style.display = 'block';
    tooltipEl.style.position = 'absolute';
    const tooltipWidth = tooltipEl.offsetWidth;
    const tooltipHeight = tooltipEl.offsetHeight;

    tooltipEl.style.left = `${position.left + window.pageXOffset + tooltip.caretX - tooltipWidth / 2}px`;
    tooltipEl.style.top = `${position.top + window.pageYOffset + tooltip.caretY - tooltipHeight - 10}px`;
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    elements: {
      line: {
        borderJoinStyle: 'round',
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        max: 100,
        title: {
          display: true,
          text: `${t('avg')}. ${selectedIndex} ${t('score')}`,
          padding: { bottom: 10 },
          color: AppColors.secondary,
          font: { family: "'Exo 2', system-ui, sans-serif", size: 15 },
        },
        ticks: {
          padding: 10,
        },
        offset: true,
      },
      x: {
        title: {
          display: true,
          text:
            recordType === GraphRecordType.weekly
              ? t('weeksOfRecovery')
              : t('daysOfRecovery'),
          padding: { top: 20 },
          color: AppColors.secondary,
          font: { family: "'Exo 2', system-ui, sans-serif", size: 15 },
        },
        //TODO
        // ticks: {
        //   autoSkip: 0,
        // },
        offset: true,
      },
    },
    plugins: {
      tooltip: {
        events: ['click', 'mousemove'],
        enabled: false,
        external: externalTooltipHandler,
      },
      legend: {
        position: 'top' as const,
        align: 'start' as const,
        labels: {
          padding: 20,
          generateLabels: (chart: any) => {
            const { data } = chart;
            return data.datasets.map(
              (
                dataset: { label: any; borderColor: any },
                i: string | number,
              ) => {
                const meta = chart.getDatasetMeta(i);
                const hidden =
                  meta.hidden === null
                    ? chart.data.datasets[i].hidden
                    : meta.hidden;

                return {
                  text: dataset.label,
                  fillStyle: hidden ? 'rgba(0,0,0,0.1)' : dataset.borderColor,
                  hidden,
                  datasetIndex: i,
                };
              },
            );
          },
          font: {
            textDecoration: (context: {
              chart: { getDatasetMeta: (arg0: any) => any };
              datasetIndex: any;
            }) => {
              const meta = context.chart.getDatasetMeta(context.datasetIndex);
              return meta.hidden ? 'line-through' : 'none';
            },
          },
        },
      },
    },
    interaction: {
      mode: 'point' as const,
    },
  } as any;

  return (
    <div className='chart-container relative w-full px-4 md:px-[30px] pt-2 xs:[550px] sm:h-[420px]'>
      {graphLoading ? (
        <div className='flex items-center justify-center h-full'>
          <CircularProgress />
        </div>
      ) : (
        <>
          <div className='flex items-center justify-center absolute right-11 top-4 z-10'>
            <RadioButton
              defaultValue={recordType}
              onChange={onChange}
              radioOptions={[
                { label: t('daily'), value: GraphRecordType.daily },
                { label: t('weekly'), value: GraphRecordType.weekly },
              ]}
            />
          </div>
          <div
            className='flex flex-1 h-[400px] xs:mt-12 '
            onMouseLeave={() => {
              let tooltipEl = document.getElementById('chartjs-tooltip');
              if (tooltipEl) {
                tooltipEl.style.display = 'none';
              }
            }}
          >
            <Line
              data={chartData}
              options={options}
              plugins={[plugin]}
            />
          </div>
          <div className='flex items-center justify-center absolute right-11 bottom-4 z-10'>
            <Image
              src={refreshIcon}
              alt='refresh'
              className={`cursor-pointer ${isRefreshing ? 'animate-spin' : ''}`}
              onClick={() => {
                dispatch(onRefreshPatientAnalyticsGraph(treatmentKey));
              }}
            />
            <span className='text-textSecondary-100 font-medium text-sm ml-1'>
              {isRefreshing
                ? t('updating')
                : formatLastUpdatedTime(graphData?.lastUpdated, t)}
            </span>
          </div>
          <PainSummaryModal
            patientName={patientName}
            treatmentKey={treatmentKey}
            ref={modalRef}
          />
        </>
      )}
    </div>
  );
};

export default PatientAnalyticsGraph;
