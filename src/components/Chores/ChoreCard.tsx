import { Chore } from '../../types';
import { useChores } from '../../hooks/useChores';
import { getRecurrenceLabel } from '../../utils/recurrence';
import { format, parseISO } from '../../utils/dateHelpers';
import {
  CheckCircle,
  Clock,
  AlertCircle,
  Repeat,
  Calendar,
  User,
  Edit2,
  Trash2,
  Play,
  RotateCcw,
} from 'lucide-react';

interface ChoreCardProps {
  chore: Chore;
  onEdit: () => void;
  onDelete: () => void;
}

export function ChoreCard({ chore, onEdit, onDelete }: ChoreCardProps) {
  const { getAssigneeName, getAssigneeColor, getCategoryColor, markComplete, markInProgress, markPending } =
    useChores();

  const assigneeName = getAssigneeName(chore.assigneeId);
  const assigneeColor = getAssigneeColor(chore.assigneeId);
  const categoryColor = getCategoryColor(chore.category);

  const priorityConfig = {
    low: { bg: 'bg-blue-50', text: 'text-blue-700', border: 'border-blue-200' },
    medium: { bg: 'bg-yellow-50', text: 'text-yellow-700', border: 'border-yellow-200' },
    high: { bg: 'bg-red-50', text: 'text-red-700', border: 'border-red-200' },
  };

  const statusConfig = {
    pending: { icon: <Clock className="w-4 h-4" />, text: 'Pending', color: 'text-gray-500' },
    'in-progress': { icon: <AlertCircle className="w-4 h-4" />, text: 'In Progress', color: 'text-blue-500' },
    completed: { icon: <CheckCircle className="w-4 h-4" />, text: 'Completed', color: 'text-green-500' },
  };

  const handleStatusAction = () => {
    if (chore.status === 'pending') {
      markInProgress(chore.id);
    } else if (chore.status === 'in-progress') {
      markComplete(chore.id);
    } else {
      markPending(chore.id);
    }
  };

  return (
    <div
      className={`bg-white rounded-lg border shadow-sm hover:shadow-md transition-shadow ${
        chore.status === 'completed' ? 'opacity-75' : ''
      }`}
      style={{ borderLeftWidth: '4px', borderLeftColor: assigneeColor }}
    >
      <div className="p-4">
        {/* Header */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <span className={statusConfig[chore.status].color}>
                {statusConfig[chore.status].icon}
              </span>
              <h3
                className={`font-medium text-gray-900 truncate ${
                  chore.status === 'completed' ? 'line-through text-gray-500' : ''
                }`}
              >
                {chore.title}
              </h3>
              {chore.recurrence && (
                <span title="Recurring"><Repeat className="w-4 h-4 text-indigo-400 shrink-0" /></span>
              )}
            </div>
            {chore.description && (
              <p className="mt-1 text-sm text-gray-500 line-clamp-2">{chore.description}</p>
            )}
          </div>

          <span
            className={`shrink-0 px-2 py-1 text-xs font-medium rounded ${
              priorityConfig[chore.priority].bg
            } ${priorityConfig[chore.priority].text} ${priorityConfig[chore.priority].border} border`}
          >
            {chore.priority}
          </span>
        </div>

        {/* Details */}
        <div className="mt-3 flex flex-wrap items-center gap-3 text-sm">
          <span
            className="flex items-center gap-1 px-2 py-0.5 rounded"
            style={{ backgroundColor: `${categoryColor}15`, color: categoryColor }}
          >
            {chore.category}
          </span>

          <span className="flex items-center gap-1 text-gray-500">
            <Calendar className="w-3.5 h-3.5" />
            {format(parseISO(chore.dueDate), 'MMM d, yyyy')}
          </span>

          <span
            className="flex items-center gap-1 px-2 py-0.5 rounded"
            style={{ backgroundColor: `${assigneeColor}15`, color: assigneeColor }}
          >
            <User className="w-3.5 h-3.5" />
            {assigneeName}
          </span>

          {chore.recurrence && (
            <span className="text-indigo-600 text-xs">
              {getRecurrenceLabel(chore.recurrence)}
            </span>
          )}
        </div>

        {chore.notes && (
          <p className="mt-2 text-xs text-gray-400 italic line-clamp-1">
            Note: {chore.notes}
          </p>
        )}

        {/* Actions */}
        <div className="mt-3 pt-3 border-t border-gray-100 flex items-center justify-between">
          <button
            onClick={handleStatusAction}
            className={`flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium rounded-lg transition-colors ${
              chore.status === 'completed'
                ? 'text-gray-600 hover:bg-gray-100'
                : chore.status === 'in-progress'
                ? 'text-green-600 hover:bg-green-50'
                : 'text-blue-600 hover:bg-blue-50'
            }`}
          >
            {chore.status === 'completed' ? (
              <>
                <RotateCcw className="w-4 h-4" />
                Reopen
              </>
            ) : chore.status === 'in-progress' ? (
              <>
                <CheckCircle className="w-4 h-4" />
                Complete
              </>
            ) : (
              <>
                <Play className="w-4 h-4" />
                Start
              </>
            )}
          </button>

          <div className="flex items-center gap-1">
            <button
              onClick={onEdit}
              className="p-2 text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors"
              title="Edit"
            >
              <Edit2 className="w-4 h-4" />
            </button>
            <button
              onClick={onDelete}
              className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
              title="Delete"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
