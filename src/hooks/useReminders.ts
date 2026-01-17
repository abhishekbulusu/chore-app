import { useEffect, useState, useCallback, useMemo } from 'react';
import { useApp } from '../context/AppContext';
import { Reminder, Chore } from '../types';
import { isBefore, isToday, parseISO, addDays } from '../utils/dateHelpers';

export function useReminders() {
  const { chores, reminders, dismissReminder, clearDismissedReminders } = useApp();
  const [activeReminders, setActiveReminders] = useState<(Reminder & { chore: Chore })[]>([]);

  const checkDueChores = useCallback(() => {
    const now = new Date();

    const dueReminders: (Reminder & { chore: Chore })[] = [];

    chores.forEach(chore => {
      if (chore.status === 'completed') return;

      const dueDate = parseISO(chore.dueDate);
      const isDueToday = isToday(dueDate);
      const isOverdue = isBefore(dueDate, now) && !isToday(dueDate);
      const isDueTomorrow = isToday(addDays(dueDate, -1));

      const existingReminder = reminders.find(
        r => r.choreId === chore.id && !r.dismissed
      );

      if ((isDueToday || isOverdue || isDueTomorrow) && !existingReminder) {
        let message = '';
        if (isOverdue) {
          message = `"${chore.title}" is overdue!`;
        } else if (isDueToday) {
          message = `"${chore.title}" is due today!`;
        } else if (isDueTomorrow) {
          message = `"${chore.title}" is due tomorrow!`;
        }

        if (message) {
          dueReminders.push({
            id: `${chore.id}-${Date.now()}`,
            choreId: chore.id,
            message,
            dueDate: chore.dueDate,
            dismissed: false,
            chore,
          });
        }
      } else if (existingReminder) {
        dueReminders.push({
          ...existingReminder,
          chore,
        });
      }
    });

    setActiveReminders(dueReminders);
  }, [chores, reminders]);

  useEffect(() => {
    checkDueChores();
    const interval = setInterval(checkDueChores, 60000);
    return () => clearInterval(interval);
  }, [checkDueChores]);

  const undismissedReminders = useMemo(() => {
    return activeReminders.filter(r => !r.dismissed);
  }, [activeReminders]);

  const overdueCount = useMemo(() => {
    const now = new Date();
    return chores.filter(chore => {
      if (chore.status === 'completed') return false;
      const dueDate = parseISO(chore.dueDate);
      return isBefore(dueDate, now) && !isToday(dueDate);
    }).length;
  }, [chores]);

  const dueTodayCount = useMemo(() => {
    return chores.filter(chore => {
      if (chore.status === 'completed') return false;
      const dueDate = parseISO(chore.dueDate);
      return isToday(dueDate);
    }).length;
  }, [chores]);

  return {
    activeReminders: undismissedReminders,
    dismissReminder,
    clearDismissedReminders,
    overdueCount,
    dueTodayCount,
    checkDueChores,
  };
}
