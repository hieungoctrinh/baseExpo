import dayjs from 'dayjs';
import customParseFormat from 'dayjs/plugin/customParseFormat';
import relativeTime from 'dayjs/plugin/relativeTime';
import timezone from 'dayjs/plugin/timezone';
import utc from 'dayjs/plugin/utc';

// Extend dayjs with plugins
dayjs.extend(relativeTime);
dayjs.extend(utc);
dayjs.extend(timezone);
dayjs.extend(customParseFormat);

export const dateUtils = {
  // Format date
  format: (date: string | Date, format = 'DD/MM/YYYY') => {
    return dayjs(date).format(format);
  },

  // Get relative time
  fromNow: (date: string | Date) => {
    return dayjs(date).fromNow();
  },

  // Check if date is today
  isToday: (date: string | Date) => {
    return dayjs(date).isSame(dayjs(), 'day');
  },

  // Check if date is yesterday
  isYesterday: (date: string | Date) => {
    return dayjs(date).isSame(dayjs().subtract(1, 'day'), 'day');
  },

  // Get start of day
  startOfDay: (date?: string | Date) => {
    return dayjs(date).startOf('day');
  },

  // Get end of day
  endOfDay: (date?: string | Date) => {
    return dayjs(date).endOf('day');
  },

  // Add time
  add: (date: string | Date, amount: number, unit: dayjs.ManipulateType) => {
    return dayjs(date).add(amount, unit);
  },

  // Subtract time
  subtract: (
    date: string | Date,
    amount: number,
    unit: dayjs.ManipulateType
  ) => {
    return dayjs(date).subtract(amount, unit);
  },
};

export { dayjs };
