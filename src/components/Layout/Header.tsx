import { useReminders } from '../../hooks/useReminders';
import { useChores } from '../../hooks/useChores';
import { downloadICS } from '../../utils/icsExport';
import { useApp } from '../../context/AppContext';
import {
  ClipboardList,
  Calendar,
  List,
  Download,
  Bell,
  AlertTriangle,
  CheckCircle,
  Clock,
} from 'lucide-react';

interface HeaderProps {
  activeTab: 'calendar' | 'list';
  onTabChange: (tab: 'calendar' | 'list') => void;
}

export function Header({ activeTab, onTabChange }: HeaderProps) {
  const { overdueCount, dueTodayCount } = useReminders();
  const { chores, pendingChores, inProgressChores, completedChores } = useChores();
  const { teamMembers } = useApp();

  const handleExport = () => {
    if (chores.length === 0) {
      alert('No chores to export');
      return;
    }
    downloadICS(chores, teamMembers);
  };

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="p-2 bg-indigo-600 rounded-lg">
              <ClipboardList className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900">Office Chores</h1>
              <p className="text-xs text-gray-500 -mt-0.5">Team Task Manager</p>
            </div>
          </div>

          {/* Stats */}
          <div className="hidden md:flex items-center gap-6">
            {overdueCount > 0 && (
              <div className="flex items-center gap-1.5 text-red-600">
                <AlertTriangle className="w-4 h-4" />
                <span className="text-sm font-medium">{overdueCount} overdue</span>
              </div>
            )}
            {dueTodayCount > 0 && (
              <div className="flex items-center gap-1.5 text-yellow-600">
                <Bell className="w-4 h-4" />
                <span className="text-sm font-medium">{dueTodayCount} due today</span>
              </div>
            )}
            <div className="flex items-center gap-4 text-sm text-gray-500">
              <span className="flex items-center gap-1">
                <Clock className="w-4 h-4" />
                {pendingChores.length} pending
              </span>
              <span className="flex items-center gap-1 text-blue-600">
                <Clock className="w-4 h-4" />
                {inProgressChores.length} in progress
              </span>
              <span className="flex items-center gap-1 text-green-600">
                <CheckCircle className="w-4 h-4" />
                {completedChores.length} done
              </span>
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-3">
            {/* View Toggle */}
            <div className="flex items-center bg-gray-100 rounded-lg p-1">
              <button
                onClick={() => onTabChange('calendar')}
                className={`flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium rounded-md transition-colors ${
                  activeTab === 'calendar'
                    ? 'bg-white text-indigo-600 shadow-sm'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <Calendar className="w-4 h-4" />
                <span className="hidden sm:inline">Calendar</span>
              </button>
              <button
                onClick={() => onTabChange('list')}
                className={`flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium rounded-md transition-colors ${
                  activeTab === 'list'
                    ? 'bg-white text-indigo-600 shadow-sm'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <List className="w-4 h-4" />
                <span className="hidden sm:inline">List</span>
              </button>
            </div>

            {/* Export */}
            <button
              onClick={handleExport}
              className="flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
              title="Export to ICS"
            >
              <Download className="w-4 h-4" />
              <span className="hidden sm:inline">Export</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
