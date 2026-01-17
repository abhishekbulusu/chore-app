import {
  format,
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  eachDayOfInterval,
  addDays,
  addWeeks,
  addMonths,
  subDays,
  subWeeks,
  subMonths,
  isSameDay,
  isSameMonth,
  isToday,
  isBefore,
  isAfter,
  parseISO,
  startOfDay,
  endOfDay,
} from 'date-fns';

export const formatDate = (date: Date | string, formatStr: string = 'yyyy-MM-dd'): string => {
  const d = typeof date === 'string' ? parseISO(date) : date;
  return format(d, formatStr);
};

export const getMonthDays = (date: Date): Date[] => {
  const start = startOfWeek(startOfMonth(date));
  const end = endOfWeek(endOfMonth(date));
  return eachDayOfInterval({ start, end });
};

export const getWeekDays = (date: Date): Date[] => {
  const start = startOfWeek(date);
  const end = endOfWeek(date);
  return eachDayOfInterval({ start, end });
};

export const navigateDate = (
  date: Date,
  view: 'month' | 'week' | 'day',
  direction: 'prev' | 'next'
): Date => {
  const isPrev = direction === 'prev';
  switch (view) {
    case 'month':
      return isPrev ? subMonths(date, 1) : addMonths(date, 1);
    case 'week':
      return isPrev ? subWeeks(date, 1) : addWeeks(date, 1);
    case 'day':
      return isPrev ? subDays(date, 1) : addDays(date, 1);
    default:
      return date;
  }
};

export const getViewTitle = (date: Date, view: 'month' | 'week' | 'day'): string => {
  switch (view) {
    case 'month':
      return format(date, 'MMMM yyyy');
    case 'week': {
      const weekStart = startOfWeek(date);
      const weekEnd = endOfWeek(date);
      if (isSameMonth(weekStart, weekEnd)) {
        return `${format(weekStart, 'MMM d')} - ${format(weekEnd, 'd, yyyy')}`;
      }
      return `${format(weekStart, 'MMM d')} - ${format(weekEnd, 'MMM d, yyyy')}`;
    }
    case 'day':
      return format(date, 'EEEE, MMMM d, yyyy');
    default:
      return '';
  }
};

export const getHoursOfDay = (): number[] => {
  return Array.from({ length: 24 }, (_, i) => i);
};

export const formatHour = (hour: number): string => {
  if (hour === 0) return '12 AM';
  if (hour === 12) return '12 PM';
  if (hour < 12) return `${hour} AM`;
  return `${hour - 12} PM`;
};

export {
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  addDays,
  addWeeks,
  addMonths,
  isSameDay,
  isSameMonth,
  isToday,
  isBefore,
  isAfter,
  parseISO,
  startOfDay,
  endOfDay,
  format,
};
