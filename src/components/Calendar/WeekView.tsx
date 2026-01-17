import { ChoreInstance } from '../../types';
import { ChoreEvent } from './ChoreEvent';
import { getWeekDays, isSameDay, isToday, format, getHoursOfDay, formatHour } from '../../utils/dateHelpers';

interface WeekViewProps {
  currentDate: Date;
  choreInstances: ChoreInstance[];
  onSelectDate: (date: Date) => void;
  onSelectChore: (instance: ChoreInstance) => void;
}

export function WeekView({ currentDate, choreInstances, onSelectDate, onSelectChore }: WeekViewProps) {
  const days = getWeekDays(currentDate);
  const hours = getHoursOfDay();

  const getChoresForDay = (day: Date): ChoreInstance[] => {
    return choreInstances.filter(instance => isSameDay(instance.date, day));
  };

  return (
    <div className="flex flex-col h-full overflow-hidden">
      <div className="grid grid-cols-8 border-b border-gray-200 bg-gray-50">
        <div className="py-2 px-2 text-center text-sm font-medium text-gray-400">
          Time
        </div>
        {days.map((day, index) => {
          const isCurrentDay = isToday(day);
          return (
            <div
              key={index}
              className={`py-2 text-center border-l border-gray-200 ${
                isCurrentDay ? 'bg-indigo-50' : ''
              }`}
            >
              <div className="text-sm font-medium text-gray-600">
                {format(day, 'EEE')}
              </div>
              <button
                onClick={() => onSelectDate(day)}
                className={`w-8 h-8 flex items-center justify-center text-lg mx-auto rounded-full ${
                  isCurrentDay
                    ? 'bg-indigo-600 text-white font-semibold'
                    : 'text-gray-900 hover:bg-gray-100'
                }`}
              >
                {format(day, 'd')}
              </button>
            </div>
          );
        })}
      </div>

      <div className="flex-1 overflow-y-auto scrollbar-thin">
        <div className="min-h-full">
          {/* All-day events section */}
          <div className="grid grid-cols-8 border-b border-gray-300 bg-gray-50">
            <div className="py-2 px-2 text-xs text-gray-500 border-r border-gray-200">
              All day
            </div>
            {days.map((day, dayIndex) => {
              const dayChores = getChoresForDay(day);
              return (
                <div
                  key={dayIndex}
                  className="p-1 min-h-[60px] border-l border-gray-200"
                >
                  <div className="space-y-1">
                    {dayChores.slice(0, 2).map((instance, i) => (
                      <ChoreEvent
                        key={`${instance.chore.id}-${i}`}
                        instance={instance}
                        compact
                        onClick={() => onSelectChore(instance)}
                      />
                    ))}
                    {dayChores.length > 2 && (
                      <button
                        onClick={() => onSelectDate(day)}
                        className="text-xs text-indigo-600 hover:text-indigo-800"
                      >
                        +{dayChores.length - 2} more
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Time slots */}
          {hours.map(hour => (
            <div key={hour} className="grid grid-cols-8 border-b border-gray-100">
              <div className="py-3 px-2 text-xs text-gray-500 text-right pr-3 border-r border-gray-200">
                {formatHour(hour)}
              </div>
              {days.map((day, dayIndex) => (
                <div
                  key={dayIndex}
                  className={`border-l border-gray-200 min-h-[48px] hover:bg-gray-50 cursor-pointer ${
                    isToday(day) ? 'bg-indigo-50/30' : ''
                  }`}
                  onClick={() => onSelectDate(day)}
                />
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
