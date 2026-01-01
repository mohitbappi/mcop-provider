import { getDaysOfShiftDayjsMapping } from '@/utils/helpers';
import dayjs, { Dayjs } from 'dayjs';
import duration from 'dayjs/plugin/duration';
import { useTranslations } from 'next-intl';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

dayjs.extend(duration);

export interface ShiftTimeCounterProps {
  initialDaysOfWeek?: number[];
  startTime?: number;
  endTime?: number;
}

interface Countdown {
  hours: string;
  minutes: string;
  seconds: string;
}

export const ShiftTimeCounter: React.FC<ShiftTimeCounterProps> = ({
  initialDaysOfWeek,
  startTime,
  endTime,
}) => {
  const daysOfWeek = initialDaysOfWeek?.map((day) =>
    getDaysOfShiftDayjsMapping(day),
  );
  const t = useTranslations();
  const router = useRouter();
  const [countdown, setCountdown] = useState<Countdown>({
    hours: '00',
    minutes: '00',
    seconds: '00',
  });

  useEffect(() => {
    const interval = setInterval(() => {
      const now = dayjs();
      const nextShiftTime = getNextShiftTime(daysOfWeek, startTime, endTime);

      if (now.isBefore(nextShiftTime) || nextShiftTime.isSame(now, 'day')) {
        const diff = nextShiftTime.diff(now);
        if (diff > 0) {
          const timeRemaining = dayjs.duration(diff);
          setCountdown({
            hours: String(Math.floor(timeRemaining.asHours())).padStart(2, '0'),
            minutes: String(timeRemaining.minutes()).padStart(2, '0'),
            seconds: String(timeRemaining.seconds()).padStart(2, '0'),
          });
        } else {
          setCountdown({
            hours: '00',
            minutes: '00',
            seconds: '00',
          });
          router.push('/en/clinic/1/teams');
        }
      } else {
        setCountdown({
          hours: '00',
          minutes: '00',
          seconds: '00',
        });
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [daysOfWeek, startTime, endTime]);

  const getNextShiftTime = (
    daysOfWeek?: number[],
    startTime?: number,
    endTime?: number,
  ): Dayjs => {
    const now = dayjs();
    const currentDay = now.day();
    const startTimeDayjs = dayjs.unix(startTime ?? 0);
    const startHours = startTimeDayjs.hour();
    const startMinutes = startTimeDayjs.minute();
    const startSeconds = startTimeDayjs.second();

    let nextOnCallDay = daysOfWeek?.find((day) => day >= currentDay);

    if (!nextOnCallDay) {
      nextOnCallDay = daysOfWeek ? daysOfWeek[0] : currentDay;
    }

    const daysToAdd =
      nextOnCallDay > currentDay
        ? nextOnCallDay - currentDay
        : 7 - currentDay + nextOnCallDay;

    const nextOnCallDate = now
      .add(daysToAdd, 'day')
      .startOf('day')
      .add(startHours, 'hour')
      .add(startMinutes, 'minute')
      .add(startSeconds, 'second');

    if (nextOnCallDay === currentDay) {
      const todayStartTime = now
        .startOf('day')
        .add(startHours, 'hour')
        .add(startMinutes, 'minute')
        .add(startSeconds, 'second');

      if (now.isBefore(todayStartTime)) {
        return todayStartTime;
      } else if (endTime) {
        const endTimeDayjs = dayjs.unix(endTime);
        const endHours = endTimeDayjs.hour();
        const endMinutes = endTimeDayjs.minute();
        const endSeconds = endTimeDayjs.second();

        const endShiftTime = now
          .startOf('day')
          .add(endHours, 'hour')
          .add(endMinutes, 'minute')
          .add(endSeconds, 'second');

        if (now.isAfter(endShiftTime)) {
          return getNextShiftTime(daysOfWeek, startTime, endTime);
        }
      }
    }

    return nextOnCallDate;
  };

  const gradientTextClass =
    'bg-gradient-to-r from-[#0019FF] via-[#0085FF] to-[#80FF00] bg-clip-text text-transparent';

  return (
    <div className='flex items-center justify-center'>
      <div className='flex flex-col mr-[84px]'>
        <span
          className={`font-semibold text-[40px] sm:text-[76px] mx:text-[96px] ${gradientTextClass}`}
        >
          {countdown.hours}
        </span>
        <span
          className={`font-semibold text-[14px] sm:text-[28px] mx:text-4xl ${gradientTextClass}`}
        >
          {t('hours')}
        </span>
      </div>
      <div className='flex flex-col mr-[84px]'>
        <span
          className={`font-semibold text-[40px] sm:text-[76px] mx:text-[96px] ${gradientTextClass}`}
        >
          {countdown.minutes}
        </span>
        <span
          className={`font-semibold text-[14px] sm:text-[28px] mx:text-4xl ${gradientTextClass}`}
        >
          {t('minutes')}
        </span>
      </div>
      <div className='flex flex-col'>
        <span
          className={`font-semibold text-[40px] sm:text-[76px] mx:text-[96px] ${gradientTextClass}`}
        >
          {countdown.seconds}
        </span>
        <span
          className={`font-semibold text-[14px] sm:text-[28px] mx:text-4xl ${gradientTextClass}`}
        >
          {t('seconds')}
        </span>
      </div>
    </div>
  );
};
