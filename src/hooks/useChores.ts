import { useMemo, useCallback } from 'react';
import { useApp } from '../context/AppContext';
import { ChoreInstance } from '../types';
import { getChoresForDate, getChoresForDateRange } from '../utils/recurrence';
import { startOfMonth, endOfMonth, startOfWeek, endOfWeek, startOfDay, endOfDay } from '../utils/dateHelpers';

export function useChores() {
  const {
    chores,
    addChore,
    updateChore,
    deleteChore,
    teamMembers,
    categories,
  } = useApp();

  const getChoresByDate = useCallback(
    (date: Date): ChoreInstance[] => {
      return getChoresForDate(chores, date);
    },
    [chores]
  );

  const getChoresForMonth = useCallback(
    (date: Date): ChoreInstance[] => {
      const start = startOfWeek(startOfMonth(date));
      const end = endOfWeek(endOfMonth(date));
      return getChoresForDateRange(chores, start, end);
    },
    [chores]
  );

  const getChoresForWeek = useCallback(
    (date: Date): ChoreInstance[] => {
      const start = startOfWeek(date);
      const end = endOfWeek(date);
      return getChoresForDateRange(chores, start, end);
    },
    [chores]
  );

  const getChoresForDay = useCallback(
    (date: Date): ChoreInstance[] => {
      const start = startOfDay(date);
      const end = endOfDay(date);
      return getChoresForDateRange(chores, start, end);
    },
    [chores]
  );

  const getAssigneeName = useCallback(
    (assigneeId: string | null): string => {
      if (!assigneeId) return 'Unassigned';
      const member = teamMembers.find(m => m.id === assigneeId);
      return member ? member.name : 'Unknown';
    },
    [teamMembers]
  );

  const getAssigneeColor = useCallback(
    (assigneeId: string | null): string => {
      if (!assigneeId) return '#9ca3af';
      const member = teamMembers.find(m => m.id === assigneeId);
      return member ? member.color : '#9ca3af';
    },
    [teamMembers]
  );

  const getCategoryColor = useCallback(
    (categoryName: string): string => {
      const category = categories.find(c => c.name === categoryName);
      return category ? category.color : '#6b7280';
    },
    [categories]
  );

  const pendingChores = useMemo(
    () => chores.filter(c => c.status === 'pending'),
    [chores]
  );

  const inProgressChores = useMemo(
    () => chores.filter(c => c.status === 'in-progress'),
    [chores]
  );

  const completedChores = useMemo(
    () => chores.filter(c => c.status === 'completed'),
    [chores]
  );

  const markComplete = useCallback(
    (id: string) => {
      updateChore(id, { status: 'completed' });
    },
    [updateChore]
  );

  const markInProgress = useCallback(
    (id: string) => {
      updateChore(id, { status: 'in-progress' });
    },
    [updateChore]
  );

  const markPending = useCallback(
    (id: string) => {
      updateChore(id, { status: 'pending', completedAt: undefined });
    },
    [updateChore]
  );

  return {
    chores,
    addChore,
    updateChore,
    deleteChore,
    getChoresByDate,
    getChoresForMonth,
    getChoresForWeek,
    getChoresForDay,
    getAssigneeName,
    getAssigneeColor,
    getCategoryColor,
    pendingChores,
    inProgressChores,
    completedChores,
    markComplete,
    markInProgress,
    markPending,
  };
}
