import { ChoreInstance } from '../../types';
import { useChores } from '../../hooks/useChores';
import { CheckCircle, Clock, AlertCircle, Repeat } from 'lucide-react';

interface ChoreEventProps {
  instance: ChoreInstance;
  compact?: boolean;
  onClick?: () => void;
}

export function ChoreEvent({ instance, compact = false, onClick }: ChoreEventProps) {
  const { getAssigneeColor, getCategoryColor } = useChores();
  const { chore, isRecurring } = instance;

  const assigneeColor = getAssigneeColor(chore.assigneeId);
  const categoryColor = getCategoryColor(chore.category);

  const priorityColors = {
    low: 'bg-blue-100 text-blue-800',
    medium: 'bg-yellow-100 text-yellow-800',
    high: 'bg-red-100 text-red-800',
  };

  const statusIcons = {
    pending: <Clock className="w-3 h-3" />,
    'in-progress': <AlertCircle className="w-3 h-3" />,
    completed: <CheckCircle className="w-3 h-3" />,
  };

  const statusColors = {
    pending: 'text-gray-500',
    'in-progress': 'text-blue-500',
    completed: 'text-green-500',
  };

  if (compact) {
    return (
      <button
        onClick={onClick}
        className="w-full text-left px-1.5 py-0.5 text-xs rounded truncate flex items-center gap-1 hover:opacity-80 transition-opacity"
        style={{ backgroundColor: `${assigneeColor}20`, borderLeft: `3px solid ${assigneeColor}` }}
      >
        <span className={statusColors[chore.status]}>{statusIcons[chore.status]}</span>
        <span className="truncate">{chore.title}</span>
        {isRecurring && <Repeat className="w-2.5 h-2.5 text-gray-400 shrink-0" />}
      </button>
    );
  }

  return (
    <button
      onClick={onClick}
      className="w-full text-left p-2 rounded-lg shadow-sm border hover:shadow-md transition-shadow bg-white"
      style={{ borderLeftWidth: '4px', borderLeftColor: assigneeColor }}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1.5">
            <span className={statusColors[chore.status]}>{statusIcons[chore.status]}</span>
            <span className="font-medium text-sm text-gray-900 truncate">{chore.title}</span>
            {isRecurring && <Repeat className="w-3 h-3 text-gray-400 shrink-0" />}
          </div>
          {chore.description && (
            <p className="text-xs text-gray-500 mt-1 line-clamp-2">{chore.description}</p>
          )}
        </div>
        <span
          className={`text-xs px-1.5 py-0.5 rounded shrink-0 ${priorityColors[chore.priority]}`}
        >
          {chore.priority}
        </span>
      </div>
      <div className="flex items-center gap-2 mt-2 text-xs">
        <span
          className="px-1.5 py-0.5 rounded"
          style={{ backgroundColor: `${categoryColor}20`, color: categoryColor }}
        >
          {chore.category}
        </span>
        {chore.assigneeId && (
          <span
            className="px-1.5 py-0.5 rounded"
            style={{ backgroundColor: `${assigneeColor}20`, color: assigneeColor }}
          >
            Assigned
          </span>
        )}
      </div>
    </button>
  );
}
