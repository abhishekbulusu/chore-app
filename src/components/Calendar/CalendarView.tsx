import { useState, useMemo } from 'react';
import { CalendarView as ViewType, ChoreInstance } from '../../types';
import { MonthView } from './MonthView';
import { WeekView } from './WeekView';
import { DayView } from './DayView';
import { useChores } from '../../hooks/useChores';
import { navigateDate, getViewTitle } from '../../utils/dateHelpers';
import { ChevronLeft, ChevronRight, Calendar, LayoutGrid, Columns, Square } from 'lucide-react';

interface CalendarViewProps {
  onSelectChore: (instance: ChoreInstance) => void;
  onAddChore: (date?: Date) => void;
}

export function CalendarView({ onSelectChore, onAddChore }: CalendarViewProps) {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [view, setView] = useState<ViewType>('month');
  const { getChoresForMonth, getChoresForWeek, getChoresForDay } = useChores();

  const choreInstances = useMemo(() => {
    switch (view) {
      case 'month':
        return getChoresForMonth(currentDate);
      case 'week':
        return getChoresForWeek(currentDate);
      case 'day':
        return getChoresForDay(currentDate);
      default:
        return [];
    }
  }, [view, currentDate, getChoresForMonth, getChoresForWeek, getChoresForDay]);

  const handleNavigate = (direction: 'prev' | 'next') => {
    setCurrentDate(navigateDate(currentDate, view, direction));
  };

  const handleToday = () => {
    setCurrentDate(new Date());
  };

  const handleSelectDate = (date: Date) => {
    setCurrentDate(date);
    if (view === 'month') {
      setView('day');
    }
  };

  const viewButtons: { value: ViewType; label: string; icon: React.ReactNode }[] = [
    { value: 'month', label: 'Month', icon: <LayoutGrid className="w-4 h-4" /> },
    { value: 'week', label: 'Week', icon: <Columns className="w-4 h-4" /> },
    { value: 'day', label: 'Day', icon: <Square className="w-4 h-4" /> },
  ];

  return (
    <div className="flex flex-col h-full bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-gray-200 bg-gray-50">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1">
            <button
              onClick={() => handleNavigate('prev')}
              className="p-2 rounded-lg hover:bg-gray-200 transition-colors"
              aria-label="Previous"
            >
              <ChevronLeft className="w-5 h-5 text-gray-600" />
            </button>
            <button
              onClick={() => handleNavigate('next')}
              className="p-2 rounded-lg hover:bg-gray-200 transition-colors"
              aria-label="Next"
            >
              <ChevronRight className="w-5 h-5 text-gray-600" />
            </button>
          </div>

          <button
            onClick={handleToday}
            className="px-3 py-1.5 text-sm font-medium text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors"
          >
            Today
          </button>

          <h2 className="text-lg font-semibold text-gray-900">
            {getViewTitle(currentDate, view)}
          </h2>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center bg-gray-100 rounded-lg p-1">
            {viewButtons.map(btn => (
              <button
                key={btn.value}
                onClick={() => setView(btn.value)}
                className={`flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium rounded-md transition-colors ${
                  view === btn.value
                    ? 'bg-white text-indigo-600 shadow-sm'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                {btn.icon}
                <span className="hidden sm:inline">{btn.label}</span>
              </button>
            ))}
          </div>

          <button
            onClick={() => onAddChore(currentDate)}
            className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-lg hover:bg-indigo-700 transition-colors"
          >
            <Calendar className="w-4 h-4" />
            <span className="hidden sm:inline">Add Chore</span>
          </button>
        </div>
      </div>

      {/* Calendar Content */}
      <div className="flex-1 overflow-hidden">
        {view === 'month' && (
          <MonthView
            currentDate={currentDate}
            choreInstances={choreInstances}
            onSelectDate={handleSelectDate}
            onSelectChore={onSelectChore}
          />
        )}
        {view === 'week' && (
          <WeekView
            currentDate={currentDate}
            choreInstances={choreInstances}
            onSelectDate={handleSelectDate}
            onSelectChore={onSelectChore}
          />
        )}
        {view === 'day' && (
          <DayView
            currentDate={currentDate}
            choreInstances={choreInstances}
            onSelectChore={onSelectChore}
          />
        )}
      </div>
    </div>
  );
}
