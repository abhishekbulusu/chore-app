import { useReminders } from '../../hooks/useReminders';
import { X, Bell, AlertTriangle, Calendar } from 'lucide-react';

export function ReminderToast() {
  const { activeReminders, dismissReminder } = useReminders();

  if (activeReminders.length === 0) return null;

  return (
    <div className="fixed bottom-4 right-4 z-50 space-y-2 max-w-sm">
      {activeReminders.slice(0, 3).map(reminder => {
        const isOverdue = reminder.message.includes('overdue');
        const isDueToday = reminder.message.includes('due today');

        return (
          <div
            key={reminder.id}
            className={`flex items-start gap-3 p-4 rounded-lg shadow-lg border ${
              isOverdue
                ? 'bg-red-50 border-red-200'
                : isDueToday
                ? 'bg-yellow-50 border-yellow-200'
                : 'bg-blue-50 border-blue-200'
            }`}
          >
            <div
              className={`shrink-0 p-2 rounded-full ${
                isOverdue
                  ? 'bg-red-100 text-red-600'
                  : isDueToday
                  ? 'bg-yellow-100 text-yellow-600'
                  : 'bg-blue-100 text-blue-600'
              }`}
            >
              {isOverdue ? (
                <AlertTriangle className="w-4 h-4" />
              ) : isDueToday ? (
                <Bell className="w-4 h-4" />
              ) : (
                <Calendar className="w-4 h-4" />
              )}
            </div>
            <div className="flex-1 min-w-0">
              <p
                className={`text-sm font-medium ${
                  isOverdue ? 'text-red-800' : isDueToday ? 'text-yellow-800' : 'text-blue-800'
                }`}
              >
                {reminder.message}
              </p>
              <p className="text-xs text-gray-500 mt-1 truncate">
                {reminder.chore.category} • {reminder.chore.priority} priority
              </p>
            </div>
            <button
              onClick={() => dismissReminder(reminder.id)}
              className="shrink-0 p-1 text-gray-400 hover:text-gray-600 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        );
      })}
      {activeReminders.length > 3 && (
        <p className="text-center text-sm text-gray-500">
          +{activeReminders.length - 3} more reminders
        </p>
      )}
    </div>
  );
}
