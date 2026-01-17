import { useMemo, useCallback } from 'react';
import { useApp } from '../context/AppContext';
import { TeamMember } from '../types';

export function useTeam() {
  const {
    teamMembers,
    addTeamMember,
    updateTeamMember,
    deleteTeamMember,
    chores,
  } = useApp();

  const getMemberById = useCallback(
    (id: string): TeamMember | undefined => {
      return teamMembers.find(m => m.id === id);
    },
    [teamMembers]
  );

  const getMemberChoreCount = useCallback(
    (memberId: string): number => {
      return chores.filter(c => c.assigneeId === memberId && c.status !== 'completed').length;
    },
    [chores]
  );

  const getMemberCompletedCount = useCallback(
    (memberId: string): number => {
      return chores.filter(c => c.assigneeId === memberId && c.status === 'completed').length;
    },
    [chores]
  );

  const membersWithStats = useMemo(() => {
    return teamMembers.map(member => ({
      ...member,
      activeChores: getMemberChoreCount(member.id),
      completedChores: getMemberCompletedCount(member.id),
    }));
  }, [teamMembers, getMemberChoreCount, getMemberCompletedCount]);

  const unassignedChoresCount = useMemo(() => {
    return chores.filter(c => !c.assigneeId && c.status !== 'completed').length;
  }, [chores]);

  return {
    teamMembers,
    addTeamMember,
    updateTeamMember,
    deleteTeamMember,
    getMemberById,
    getMemberChoreCount,
    getMemberCompletedCount,
    membersWithStats,
    unassignedChoresCount,
  };
}
