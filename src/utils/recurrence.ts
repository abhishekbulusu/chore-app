import { addDays, addWeeks, addMonths, isBefore, isAfter, isSameDay, parseISO, getDay } from 'date-fns';
import { Chore, ChoreInstance, Recurrence } from '../types';

export const expandRecurringChore = (
  chore: Chore,
  rangeStart: Date,
  rangeEnd: Date
): ChoreInstance[] => {
  const instances: ChoreInstance[] = [];
  const choreDate = parseISO(chore.dueDate);

  if (!chore.recurrence) {
    if (isBefore(choreDate, rangeStart) || isAfter(choreDate, rangeEnd)) {
      return [];
    }
    return [{ chore, date: choreDate, isRecurring: false }];
  }

  const { type, interval, endDate, daysOfWeek } = chore.recurrence;
  const recurrenceEnd = endDate ? parseISO(endDate) : rangeEnd;
  const effectiveEnd = isBefore(recurrenceEnd, rangeEnd) ? recurrenceEnd : rangeEnd;

  let currentDate = choreDate;

  while (isBefore(currentDate, effectiveEnd) || isSameDay(currentDate, effectiveEnd)) {
    if (
      (isBefore(currentDate, rangeStart) && !isSameDay(currentDate, rangeStart)) === false &&
      (isAfter(currentDate, rangeEnd) && !isSameDay(currentDate, rangeEnd)) === false
    ) {
      if (type === 'weekly' && daysOfWeek && daysOfWeek.length > 0) {
        const dayOfWeek = getDay(currentDate);
        if (daysOfWeek.includes(dayOfWeek)) {
          instances.push({ chore, date: new Date(currentDate), isRecurring: true });
        }
      } else {
        instances.push({ chore, date: new Date(currentDate), isRecurring: true });
      }
    }

    currentDate = getNextOccurrence(currentDate, type, interval);

    if (instances.length > 366) break;
  }

  return instances;
};

const getNextOccurrence = (
  date: Date,
  type: Recurrence['type'],
  interval: number
): Date => {
  switch (type) {
    case 'daily':
      return addDays(date, interval);
    case 'weekly':
      return addWeeks(date, interval);
    case 'monthly':
      return addMonths(date, interval);
    default:
      return addDays(date, 1);
  }
};

export const getChoresForDate = (
  chores: Chore[],
  date: Date
): ChoreInstance[] => {
  const instances: ChoreInstance[] = [];

  for (const chore of chores) {
    const choreInstances = expandRecurringChore(chore, date, date);
    instances.push(...choreInstances);
  }

  return instances;
};

export const getChoresForDateRange = (
  chores: Chore[],
  rangeStart: Date,
  rangeEnd: Date
): ChoreInstance[] => {
  const instances: ChoreInstance[] = [];

  for (const chore of chores) {
    const choreInstances = expandRecurringChore(chore, rangeStart, rangeEnd);
    instances.push(...choreInstances);
  }

  return instances.sort((a, b) => a.date.getTime() - b.date.getTime());
};

export const getRecurrenceLabel = (recurrence?: Recurrence): string => {
  if (!recurrence) return 'One-time';

  const { type, interval, daysOfWeek } = recurrence;

  if (interval === 1) {
    switch (type) {
      case 'daily':
        return 'Daily';
      case 'weekly':
        if (daysOfWeek && daysOfWeek.length > 0) {
          const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
          return `Weekly on ${daysOfWeek.map(d => days[d]).join(', ')}`;
        }
        return 'Weekly';
      case 'monthly':
        return 'Monthly';
    }
  }

  switch (type) {
    case 'daily':
      return `Every ${interval} days`;
    case 'weekly':
      return `Every ${interval} weeks`;
    case 'monthly':
      return `Every ${interval} months`;
    default:
      return 'Custom';
  }
};
