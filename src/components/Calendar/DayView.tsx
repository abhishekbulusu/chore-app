import { ChoreInstance } from '../../types';
import { ChoreEvent } from './ChoreEvent';
import { isToday, format, getHoursOfDay, formatHour } from '../../utils/dateHelpers';

interface DayViewProps {
  currentDate: Date;
  choreInstances: ChoreInstance[];
  onSelectChore: (instance: ChoreInstance) => void;
}

export function DayView({ currentDate, choreInstances, onSelectChore }: DayViewProps) {
  const hours = getHoursOfDay();
  const isCurrentDay = isToday(currentDate);

  return (
    <div className="flex flex-col h-full overflow-hidden">
      <div className={`py-4 text-center border-b border-gray-200 ${isCurrentDay ? 'bg-indigo-50' : 'bg-gray-50'}`}>
        <div className="text-sm font-medium text-gray-600">
          {format(currentDate, 'EEEE')}
        </div>
        <div
          className={`w-12 h-12 flex items-center justify-center text-2xl mx-auto rounded-full mt-1 ${
            isCurrentDay
              ? 'bg-indigo-600 text-white font-semibold'
              : 'text-gray-900'
          }`}
        >
          {format(currentDate, 'd')}
        </div>
      </div>

      <div className="flex flex-1 overflow-hidden">
        {/* Left side - Time slots */}
        <div className="w-20 shrink-0 border-r border-gray-200 overflow-y-auto scrollbar-thin">
          <div className="py-3 px-2 text-xs text-gray-500 text-center border-b border-gray-300 bg-gray-50">
            All day
          </div>
          {hours.map(hour => (
            <div
              key={hour}
              className="py-3 px-2 text-xs text-gray-500 text-right pr-3 border-b border-gray-100 h-12"
            >
              {formatHour(hour)}
            </div>
          ))}
        </div>

        {/* Right side - Events */}
        <div className="flex-1 overflow-y-auto scrollbar-thin">
          {/* All-day events */}
          <div className="p-2 min-h-[60px] border-b border-gray-300 bg-gray-50">
            <div className="space-y-2">
              {choreInstances.map((instance, i) => (
                <ChoreEvent
                  key={`${instance.chore.id}-${i}`}
                  instance={instance}
                  onClick={() => onSelectChore(instance)}
                />
              ))}
              {choreInstances.length === 0 && (
                <p className="text-sm text-gray-400 text-center py-2">
                  No chores scheduled for this day
                </p>
              )}
            </div>
          </div>

          {/* Hourly slots */}
          {hours.map(hour => (
            <div
              key={hour}
              className={`min-h-[48px] border-b border-gray-100 hover:bg-gray-50 ${
                isCurrentDay ? 'bg-indigo-50/20' : ''
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
