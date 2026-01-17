import { useState, useCallback } from 'react';
import { AppProvider } from './context/AppContext';
import { Header } from './components/Layout/Header';
import { Sidebar } from './components/Layout/Sidebar';
import { CalendarView } from './components/Calendar/CalendarView';
import { ChoreList } from './components/Chores/ChoreList';
import { ChoreForm } from './components/Chores/ChoreForm';
import { ReminderToast } from './components/Reminders/ReminderToast';
import { Chore, ChoreInstance } from './types';

function AppContent() {
  const [activeTab, setActiveTab] = useState<'calendar' | 'list'>('calendar');
  const [isChoreFormOpen, setIsChoreFormOpen] = useState(false);
  const [editingChore, setEditingChore] = useState<Chore | null>(null);
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedMembers, setSelectedMembers] = useState<string[]>([]);

  const handleAddChore = useCallback((date?: Date) => {
    setEditingChore(null);
    setSelectedDate(date);
    setIsChoreFormOpen(true);
  }, []);

  const handleEditChore = useCallback((chore: Chore) => {
    setEditingChore(chore);
    setSelectedDate(undefined);
    setIsChoreFormOpen(true);
  }, []);

  const handleSelectChore = useCallback((instance: ChoreInstance) => {
    handleEditChore(instance.chore);
  }, [handleEditChore]);

  const handleCloseForm = useCallback(() => {
    setIsChoreFormOpen(false);
    setEditingChore(null);
    setSelectedDate(undefined);
  }, []);

  const handleCategoryToggle = useCallback((category: string) => {
    setSelectedCategories(prev =>
      prev.includes(category) ? prev.filter(c => c !== category) : [...prev, category]
    );
  }, []);

  const handleMemberToggle = useCallback((memberId: string) => {
    setSelectedMembers(prev =>
      prev.includes(memberId) ? prev.filter(m => m !== memberId) : [...prev, memberId]
    );
  }, []);

  return (
    <div className="min-h-screen bg-gray-100">
      <Header activeTab={activeTab} onTabChange={setActiveTab} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex gap-6">
          {/* Sidebar */}
          <Sidebar
            selectedCategories={selectedCategories}
            onCategoryToggle={handleCategoryToggle}
            selectedMembers={selectedMembers}
            onMemberToggle={handleMemberToggle}
          />

          {/* Main Content */}
          <main className="flex-1 min-w-0">
            {activeTab === 'calendar' ? (
              <div className="h-[calc(100vh-140px)]">
                <CalendarView
                  onSelectChore={handleSelectChore}
                  onAddChore={handleAddChore}
                />
              </div>
            ) : (
              <div>
                <div className="mb-4 flex justify-end">
                  <button
                    onClick={() => handleAddChore()}
                    className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-lg hover:bg-indigo-700 transition-colors"
                  >
                    Add Chore
                  </button>
                </div>
                <ChoreList onEditChore={handleEditChore} />
              </div>
            )}
          </main>
        </div>
      </div>

      {/* Chore Form Modal */}
      <ChoreForm
        isOpen={isChoreFormOpen}
        onClose={handleCloseForm}
        editingChore={editingChore}
        initialDate={selectedDate}
      />

      {/* Reminder Notifications */}
      <ReminderToast />
    </div>
  );
}

function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}

export default App;
