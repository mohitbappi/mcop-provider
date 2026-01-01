import dayjs from 'dayjs';
import { useState, useEffect } from 'react';
import { useTranslations } from 'next-intl';
import Image from 'next/image';
import { calendarIcnGrey, clockGrey } from '../../../public/assets/images';
import { useTimezoneOnEpoch } from '@/utils/helpers';
import { TIME_FORMAT_S } from '@/utils/constants';

const daysOfWeekLabels = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

export interface CalendarDisplayProps {
  startTime?: number;
  endTime?: number;
}

export const CalendarDisplay = (props: CalendarDisplayProps) => {
  const { startTime, endTime } = props || {};
  const t = useTranslations();
  const [currentDate, setCurrentDate] = useState(dayjs());
  const [daysInMonth, setDaysInMonth] = useState<number[]>([]);
  const [prevMonthDays, setPrevMonthDays] = useState<number[]>([]);
  const [nextMonthDays, setNextMonthDays] = useState<number[]>([]);
  const [startOfMonthDay, setStartOfMonthDay] = useState<number>(0);

  const shiftStartTime = useTimezoneOnEpoch(startTime ?? 0).format(
    TIME_FORMAT_S,
  );

  const shiftEndTime = useTimezoneOnEpoch(endTime ?? 0).format(TIME_FORMAT_S);

  useEffect(() => {
    const days = Array.from(
      { length: currentDate.daysInMonth() },
      (_, i) => i + 1,
    );
    setDaysInMonth(days);

    const startDay = currentDate.startOf('month').day();
    setStartOfMonthDay(startDay);

    const prevMonthLastDay = currentDate
      .subtract(1, 'month')
      .endOf('month')
      .date();
    const daysToShowFromPrevMonth = (startDay + 6) % 7;

    const prevDays = Array.from(
      { length: daysToShowFromPrevMonth },
      (_, i) => prevMonthLastDay - daysToShowFromPrevMonth + i + 1,
    );
    setPrevMonthDays(prevDays);

    const totalGridDays = daysToShowFromPrevMonth + days.length;
    const remainingGridDays =
      totalGridDays % 7 === 0 ? 0 : 7 - (totalGridDays % 7);

    const nextDays = Array.from({ length: remainingGridDays }, (_, i) => i + 1);
    setNextMonthDays(nextDays);
  }, [currentDate]);

  const isWeekend = (day: number) => {
    const date = currentDate.date(day);
    const dayOfWeek = date.day();
    return dayOfWeek === 0 || dayOfWeek === 6;
  };

  const isToday = (day: number) => {
    return currentDate.date(day).isSame(dayjs(), 'day');
  };

  const renderDaysOfWeek = () => {
    return daysOfWeekLabels.map((day, index) => {
      const isWeekendDay = index === 5 || index === 6;
      const textColor = isWeekendDay
        ? 'text-textSecondary-100/70'
        : 'text-blue-600';

      return (
        <div
          key={index}
          className={`w-10 h-8 text-center font-normal text-[13px] ${textColor}`}
        >
          {t(day.toLowerCase())}
        </div>
      );
    });
  };

  const renderPreviousMonthDays = () => {
    return prevMonthDays.map((day) => (
      <div
        key={`prev-${day}`}
        className='w-10 h-10 flex items-center justify-center text-textSecondary-100/70 text-[15px]'
      >
        {day}
      </div>
    ));
  };

  const renderNextMonthDays = () => {
    return nextMonthDays.map((day) => (
      <div
        key={`next-${day}`}
        className='w-10 h-10 flex items-center justify-center text-textSecondary-100/70 text-[15px]'
      >
        {day}
      </div>
    ));
  };

  const renderDaysInMonth = () => {
    return daysInMonth.map((day) => {
      const disabled = isWeekend(day);
      const isSelected = isToday(day);

      return (
        <div
          key={day}
          className={`w-10 h-10 flex items-center justify-center text-[15px]
            ${disabled ? 'text-textSecondary-100/70' : ''}
            ${isSelected ? 'bg-blue-100 text-white font-bold' : ''}
            rounded-md`}
        >
          {day}
        </div>
      );
    });
  };

  return (
    <div className='w-full max-w-lg mx-auto p-4 xs:mt-5 sm:mt-20 md:mt-[125px]'>
      <div className='flex flex-col '>
        <span className='text-[18px] font-semibold mb-[30px] text-center text-textSecondary-100/70'>
          {t('shiftSchedule')}
        </span>
        <div className='flex justify-between mb-4 pl-2 pr-8'>
          <div className='flex items-center'>
            <Image
              src={clockGrey}
              alt='clockGrey'
            />
            <span className='ml-1 xs:text-xs sm:text-[18px] font-medium text-textSecondary-100/70'>
              {`${shiftStartTime} to ${shiftEndTime}`}
            </span>
          </div>
          <div className='flex items-center'>
            <Image
              src={calendarIcnGrey}
              alt='calendarIcnGrey'
            />
            <span className='ml-1 xs:text-xs sm:text-[18px] font-medium text-textSecondary-100/70'>
              {currentDate.format('MMMM YYYY')}
            </span>
          </div>
        </div>
      </div>

      <div className='grid grid-cols-7 gap-[2px]'>{renderDaysOfWeek()}</div>

      <div className='grid grid-cols-7 gap-[1px]'>
        {renderPreviousMonthDays()}

        {renderDaysInMonth()}

        {renderNextMonthDays()}
      </div>
    </div>
  );
};
