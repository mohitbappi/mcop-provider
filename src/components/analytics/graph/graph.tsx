import React, { useEffect, useState } from 'react';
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
  ChartOptions,
} from 'chart.js';
import AppColors from '@/lib/theme/appColors';
import { RadioButton } from '@/components/radioButton';
import { appendEllipses, generateShades, parseRgb } from '@/utils/helpers';
import { useTranslations } from 'next-intl';
import { GraphRecordType } from '@/utils/enums';
import { GraphProps } from '@/lib/models/graph';
import { getFirstWord, rgbaToHex } from '@/utils/analyticsUtils';
import { hexToRgbA } from '@/utils/hexToRgba';
import { CircularProgress, hexToRgb } from '@mui/material';
import { GRAPH_COLORS } from '@/utils/constants';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
);

const Graph = (props: GraphProps) => {
  const t = useTranslations();
  const { graphData, reportingStatsCount, loading, setRecordType, recordType } =
    props || {};
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [legends, setLegends] = useState<{ label: string; bgColor: string }[]>(
    [],
  );

  useEffect(() => {
    const graphArr = getChartData();
    setLegends(
      graphArr.map((ele) => ({
        label: ele.label,
        bgColor: ele.backgroundColor,
      })),
    );
  }, [graphData]);

  const onChange = (value: GraphRecordType) => {
    setRecordType(value);
  };

  const processChartData = (data: any = [], label: string, color: string) => {
    return {
      label: appendEllipses(label, 15),
      data: data,
      borderColor: color,
      backgroundColor: color,
      fill: false,
      pointStyle: 'circle',
      tension: 0,
      pointHoverRadius: 5,
      pointRadius: 3,
    };
  };

  const labels = Object.values(graphData ?? {})?.[0]?.timePeriod || [];

  const getChartData = () => {
    const res = Object.values(graphData ?? {});
    const graphArr: {
      label: string;
      data: never[];
      borderColor: string;
      backgroundColor: string;
      fill: boolean;
    }[] = [];

    res.map((ele, ind) => {
      const {
        activityScore,
        dietScore,
        medicationScore,
        painScore,
        physicianName,
        recoveryScore,
        sleepScore,
      } = ele || {};
      const rgb = parseRgb(hexToRgb(GRAPH_COLORS[ind]));
      const shades = generateShades(rgb[0], rgb[1], rgb[2]);

      if (activityScore.length) {
        const chartData = processChartData(
          activityScore,
          reportingStatsCount > 1
            ? `${t('activity')} (${physicianName})`
            : physicianName,
          hexToRgbA(shades[0]),
        );
        graphArr.push(chartData);
      }
      if (dietScore.length) {
        const chartData = processChartData(
          dietScore,
          reportingStatsCount > 1
            ? `${t('diet')} (${physicianName})`
            : physicianName,
          hexToRgbA(shades[1]),
        );
        graphArr.push(chartData);
      }
      if (medicationScore.length) {
        const chartData = processChartData(
          medicationScore,
          reportingStatsCount > 1
            ? `${t('medication')} (${physicianName})`
            : physicianName,
          hexToRgbA(shades[2]),
        );
        graphArr.push(chartData);
      }
      if (sleepScore.length) {
        const chartData = processChartData(
          sleepScore,
          reportingStatsCount > 1
            ? `${t('sleep')} (${physicianName})`
            : physicianName,
          hexToRgbA(shades[3]),
        );
        graphArr.push(chartData);
      }
      if (painScore.length) {
        const chartData = processChartData(
          painScore,
          reportingStatsCount > 1
            ? `${t('pain')} (${physicianName})`
            : physicianName,
          hexToRgbA(shades[4]),
        );
        graphArr.push(chartData);
      }
      if (recoveryScore.length) {
        const chartData = processChartData(
          recoveryScore,
          reportingStatsCount > 1
            ? `${t('recovery')} (${physicianName})`
            : physicianName,
          hexToRgbA(shades[5]),
        );
        graphArr.push(chartData);
      }
    });

    return graphArr;
  };

  const chartData = {
    labels: labels,
    datasets: getChartData(),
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
        offset: false,
        title: {
          display: true,
          text: t('ofParameter'),
          color: AppColors.secondary,
          font: { family: "'Exo 2', system-ui, sans-serif", size: 15 },
        },
        grid: {
          offset: true,
          display: true,
        },
      },
      x: {
        title: {
          display: true,
          text: t('periodOfRecovery'),
          color: AppColors.secondary,
          font: { family: "'Exo 2', system-ui, sans-serif", size: 15 },
        },
        offset: true,
        grid: {
          display: true,
        },
      },
    },
    plugins: {
      tooltip: {
        events: ['mousemove', 'mouseout', 'click', 'touchstart', 'touchmove'],
        yAlign: 'bottom',
        backgroundColor: AppColors.white,
        bodyColor: AppColors.primary,
        bodyFont: { size: 13, weight: 700 },
        borderColor: AppColors.borderColor,
        titleColor: AppColors.secondary,
        titleFont: { size: 16, weight: 500 },
        borderWidth: 1 as const,
        padding: 10,
        bodySpacing: 8,
        cornerRadius: 8,
        caretSize: 10,
        callbacks: {
          title: (context: any) => {
            return '';
          },
          label: (context: any) => {
            const label: string = getFirstWord(context?.dataset?.label);
            const data: number[] = context?.dataset?.data ?? [];
            const count = data.length;
            const avgData = data?.reduce((prev, curr) => prev + curr) / count;

            return `   ${label} - ${parseInt(avgData.toString())}%`;
          },
        },
      },
      legend: {
        display: false,
      },
    },
    onHover: (event: any, chartElement: any) => {
      if (chartElement.length) {
        setActiveIndex(chartElement[0].datasetIndex);
      } else {
        setActiveIndex(null);
      }
    },
    hover: {
      mode: 'nearest' as const,
    },
    animation: {
      duration: 0,
    },
    interaction: {
      mode: 'point' as const,
    },
  } as ChartOptions<'line'>;

  return (
    <div className={`relative mx:h-96 h-[36rem] w-[100%] pt-2 px-0 mt-2`}>
      {loading ? (
        <div className='mx:h-96 h-[36rem] w-[100%] flex justify-center items-center bg-white'>
          <CircularProgress />
        </div>
      ) : (
        <>
          <div className='flex mx:flex-row flex-col mx:h-96 h-[36rem] pb-4 mt-10'>
            <div
              className='flex mx:flex-col flex-row mx:w-[12.5rem] w-full mx:overflow-y-auto
              mx:overflow-x-hidden overflow-x-auto
              pl-6'
            >
              <span className='font-exo2 text-xs font-medium text-textSecondary-100 absolute left-6 mx:top-4 top-12'>
                {t('legend')}
              </span>
              {legends.map((e, index) => {
                const { bgColor, label } = e || {};
                const newBgColor =
                  activeIndex === null || activeIndex === index
                    ? bgColor
                    : bgColor.replace('1)', '0.1)');
                const hexBg = rgbaToHex(newBgColor);

                return (
                  <div
                    className='flex items-center mt-8 mr-2 mx:mr-0'
                    key={label}
                  >
                    <div
                      className='w-[21px] h-2 flex'
                      style={{ background: hexBg }}
                    />
                    <span className='font-exo2 font-normal mx:text-sm text-[0.65rem] text-textSecondary-100 ml-2'>
                      {appendEllipses(label, 15)}
                    </span>
                  </div>
                );
              })}
            </div>
            <div className='mx:ml-10 ml-6 mt-4 mx:mt-0 h-[25rem] mx:h-[23rem] mx:w-full w-[calc(100%-50px)]'>
              <Line
                data={{
                  ...chartData,
                  datasets: chartData.datasets.map((dataset, index) => {
                    return {
                      ...dataset,
                      borderColor:
                        activeIndex === null || activeIndex === index
                          ? dataset.borderColor
                          : dataset.borderColor.replace('1)', '0.1)'),
                      backgroundColor:
                        activeIndex === null || activeIndex === index
                          ? dataset.backgroundColor
                          : dataset.backgroundColor.replace('1)', '0.1)'),
                    };
                  }),
                }}
                options={options}
              />
            </div>
          </div>
          <div className='absolute flex right-4 top-2'>
            <RadioButton
              defaultValue={recordType}
              onChange={(val) => onChange(val as GraphRecordType)}
              radioOptions={[
                { label: t('daily'), value: GraphRecordType.daily },
                { label: t('weekly'), value: GraphRecordType.weekly },
              ]}
            />
          </div>
        </>
      )}
    </div>
  );
};

export default Graph;
