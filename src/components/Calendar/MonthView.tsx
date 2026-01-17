import { ChoreInstance } from '../../types';
import { ChoreEvent } from './ChoreEvent';
import { getMonthDays, isSameDay, isSameMonth, isToday, format } from '../../utils/dateHelpers';

interface MonthViewProps {
  currentDate: Date;
  choreInstances: ChoreInstance[];
  onSelectDate: (date: Date) => void;
  onSelectChore: (instance: ChoreInstance) => void;
}

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export function MonthView({ currentDate, choreInstances, onSelectDate, onSelectChore }: MonthViewProps) {
  const days = getMonthDays(currentDate);

  const getChoresForDay = (day: Date): ChoreInstance[] => {
    return choreInstances.filter(instance => isSameDay(instance.date, day));
  };

  return (
    <div className="flex flex-col h-full">
      <div className="grid grid-cols-7 border-b border-gray-200">
        {WEEKDAYS.map(day => (
          <div
            key={day}
            className="py-2 text-center text-sm font-medium text-gray-600 bg-gray-50"
          >
            {day}
          </div>
        ))}
      </div>

      <div className="flex-1 grid grid-cols-7 auto-rows-fr">
        {days.map((day, index) => {
          const dayChores = getChoresForDay(day);
          const isCurrentMonth = isSameMonth(day, currentDate);
          const isCurrentDay = isToday(day);

          return (
            <div
              key={index}
              className={`min-h-[100px] border-b border-r border-gray-200 p-1 ${
                isCurrentMonth ? 'bg-white' : 'bg-gray-50'
              }`}
            >
              <button
                onClick={() => onSelectDate(day)}
                className={`w-7 h-7 flex items-center justify-center text-sm rounded-full mb-1 ${
                  isCurrentDay
                    ? 'bg-indigo-600 text-white font-semibold'
                    : isCurrentMonth
                    ? 'text-gray-900 hover:bg-gray-100'
                    : 'text-gray-400 hover:bg-gray-100'
                }`}
              >
                {format(day, 'd')}
              </button>

              <div className="space-y-0.5 overflow-hidden">
                {dayChores.slice(0, 3).map((instance, i) => (
                  <ChoreEvent
                    key={`${instance.chore.id}-${i}`}
                    instance={instance}
                    compact
                    onClick={() => onSelectChore(instance)}
                  />
                ))}
                {dayChores.length > 3 && (
                  <button
                    onClick={() => onSelectDate(day)}
                    className="text-xs text-indigo-600 hover:text-indigo-800 pl-1"
                  >
                    +{dayChores.length - 3} more
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
