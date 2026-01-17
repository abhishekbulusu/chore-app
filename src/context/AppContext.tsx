import { createContext, useContext, useCallback, useMemo, ReactNode } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { Chore, TeamMember, Category, Reminder } from '../types';

interface AppContextType {
  chores: Chore[];
  teamMembers: TeamMember[];
  categories: Category[];
  reminders: Reminder[];
  addChore: (chore: Omit<Chore, 'id' | 'createdAt'>) => void;
  updateChore: (id: string, updates: Partial<Chore>) => void;
  deleteChore: (id: string) => void;
  addTeamMember: (member: Omit<TeamMember, 'id'>) => void;
  updateTeamMember: (id: string, updates: Partial<TeamMember>) => void;
  deleteTeamMember: (id: string) => void;
  addCategory: (category: Omit<Category, 'id'>) => void;
  updateCategory: (id: string, updates: Partial<Category>) => void;
  deleteCategory: (id: string) => void;
  dismissReminder: (id: string) => void;
  clearDismissedReminders: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const defaultCategories: Category[] = [
  { id: '1', name: 'Kitchen', color: '#ef4444' },
  { id: '2', name: 'Bathroom', color: '#3b82f6' },
  { id: '3', name: 'Office Space', color: '#10b981' },
  { id: '4', name: 'Meeting Room', color: '#f59e0b' },
  { id: '5', name: 'Common Area', color: '#8b5cf6' },
];

const memberColors = [
  '#6366f1', '#ec4899', '#14b8a6', '#f97316', '#84cc16',
  '#06b6d4', '#a855f7', '#f43f5e', '#22c55e', '#eab308',
];

export function AppProvider({ children }: { children: ReactNode }) {
  const [chores, setChores] = useLocalStorage<Chore[]>('chore-app-chores', []);
  const [teamMembers, setTeamMembers] = useLocalStorage<TeamMember[]>('chore-app-members', []);
  const [categories, setCategories] = useLocalStorage<Category[]>('chore-app-categories', defaultCategories);
  const [reminders, setReminders] = useLocalStorage<Reminder[]>('chore-app-reminders', []);

  const addChore = useCallback((chore: Omit<Chore, 'id' | 'createdAt'>) => {
    const newChore: Chore = {
      ...chore,
      id: uuidv4(),
      createdAt: new Date().toISOString(),
    };
    setChores(prev => [...prev, newChore]);
  }, [setChores]);

  const updateChore = useCallback((id: string, updates: Partial<Chore>) => {
    setChores(prev =>
      prev.map(chore =>
        chore.id === id
          ? {
              ...chore,
              ...updates,
              completedAt: updates.status === 'completed' ? new Date().toISOString() : chore.completedAt,
            }
          : chore
      )
    );
  }, [setChores]);

  const deleteChore = useCallback((id: string) => {
    setChores(prev => prev.filter(chore => chore.id !== id));
    setReminders(prev => prev.filter(r => r.choreId !== id));
  }, [setChores, setReminders]);

  const addTeamMember = useCallback((member: Omit<TeamMember, 'id'>) => {
    const newMember: TeamMember = {
      ...member,
      id: uuidv4(),
      color: member.color || memberColors[teamMembers.length % memberColors.length],
    };
    setTeamMembers(prev => [...prev, newMember]);
  }, [setTeamMembers, teamMembers.length]);

  const updateTeamMember = useCallback((id: string, updates: Partial<TeamMember>) => {
    setTeamMembers(prev =>
      prev.map(member => (member.id === id ? { ...member, ...updates } : member))
    );
  }, [setTeamMembers]);

  const deleteTeamMember = useCallback((id: string) => {
    setTeamMembers(prev => prev.filter(member => member.id !== id));
    setChores(prev =>
      prev.map(chore =>
        chore.assigneeId === id ? { ...chore, assigneeId: null } : chore
      )
    );
  }, [setTeamMembers, setChores]);

  const addCategory = useCallback((category: Omit<Category, 'id'>) => {
    const newCategory: Category = {
      ...category,
      id: uuidv4(),
    };
    setCategories(prev => [...prev, newCategory]);
  }, [setCategories]);

  const updateCategory = useCallback((id: string, updates: Partial<Category>) => {
    setCategories(prev =>
      prev.map(cat => (cat.id === id ? { ...cat, ...updates } : cat))
    );
  }, [setCategories]);

  const deleteCategory = useCallback((id: string) => {
    setCategories(prev => prev.filter(cat => cat.id !== id));
  }, [setCategories]);

  const dismissReminder = useCallback((id: string) => {
    setReminders(prev =>
      prev.map(r => (r.id === id ? { ...r, dismissed: true } : r))
    );
  }, [setReminders]);

  const clearDismissedReminders = useCallback(() => {
    setReminders(prev => prev.filter(r => !r.dismissed));
  }, [setReminders]);

  const value = useMemo(
    () => ({
      chores,
      teamMembers,
      categories,
      reminders,
      addChore,
      updateChore,
      deleteChore,
      addTeamMember,
      updateTeamMember,
      deleteTeamMember,
      addCategory,
      updateCategory,
      deleteCategory,
      dismissReminder,
      clearDismissedReminders,
    }),
    [
      chores,
      teamMembers,
      categories,
      reminders,
      addChore,
      updateChore,
      deleteChore,
      addTeamMember,
      updateTeamMember,
      deleteTeamMember,
      addCategory,
      updateCategory,
      deleteCategory,
      dismissReminder,
      clearDismissedReminders,
    ]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
