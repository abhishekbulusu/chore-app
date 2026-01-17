export interface Chore {
  id: string;
  title: string;
  description?: string;
  assigneeId: string | null;
  category: string;
  priority: 'low' | 'medium' | 'high';
  status: 'pending' | 'in-progress' | 'completed';
  notes?: string;
  dueDate: string;
  recurrence?: Recurrence;
  createdAt: string;
  completedAt?: string;
}

export interface Recurrence {
  type: 'daily' | 'weekly' | 'monthly';
  interval: number;
  endDate?: string;
  daysOfWeek?: number[];
}

export interface TeamMember {
  id: string;
  name: string;
  email?: string;
  color: string;
}

export interface Category {
  id: string;
  name: string;
  color: string;
}

export type CalendarView = 'month' | 'week' | 'day';

export interface ChoreInstance {
  chore: Chore;
  date: Date;
  isRecurring: boolean;
}

export interface Reminder {
  id: string;
  choreId: string;
  message: string;
  dueDate: string;
  dismissed: boolean;
}
