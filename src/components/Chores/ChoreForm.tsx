import React, { useState, useEffect } from 'react';
import { X, Calendar, User, Tag, Flag, Repeat, FileText } from 'lucide-react';
import { Chore, Recurrence } from '../../types';
import { useApp } from '../../context/AppContext';
import { format } from '../../utils/dateHelpers';

interface ChoreFormProps {
  isOpen: boolean;
  onClose: () => void;
  editingChore?: Chore | null;
  initialDate?: Date;
}

const RECURRENCE_TYPES: { value: Recurrence['type']; label: string }[] = [
  { value: 'daily', label: 'Daily' },
  { value: 'weekly', label: 'Weekly' },
  { value: 'monthly', label: 'Monthly' },
];

const DAYS_OF_WEEK = [
  { value: 0, label: 'Sun' },
  { value: 1, label: 'Mon' },
  { value: 2, label: 'Tue' },
  { value: 3, label: 'Wed' },
  { value: 4, label: 'Thu' },
  { value: 5, label: 'Fri' },
  { value: 6, label: 'Sat' },
];

export function ChoreForm({ isOpen, onClose, editingChore, initialDate }: ChoreFormProps) {
  const { addChore, updateChore, teamMembers, categories } = useApp();

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [assigneeId, setAssigneeId] = useState<string | null>(null);
  const [category, setCategory] = useState('');
  const [priority, setPriority] = useState<Chore['priority']>('medium');
  const [status, setStatus] = useState<Chore['status']>('pending');
  const [notes, setNotes] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [isRecurring, setIsRecurring] = useState(false);
  const [recurrenceType, setRecurrenceType] = useState<Recurrence['type']>('weekly');
  const [recurrenceInterval, setRecurrenceInterval] = useState(1);
  const [recurrenceEndDate, setRecurrenceEndDate] = useState('');
  const [recurrenceDays, setRecurrenceDays] = useState<number[]>([]);

  useEffect(() => {
    if (editingChore) {
      setTitle(editingChore.title);
      setDescription(editingChore.description || '');
      setAssigneeId(editingChore.assigneeId);
      setCategory(editingChore.category);
      setPriority(editingChore.priority);
      setStatus(editingChore.status);
      setNotes(editingChore.notes || '');
      setDueDate(editingChore.dueDate.split('T')[0]);
      if (editingChore.recurrence) {
        setIsRecurring(true);
        setRecurrenceType(editingChore.recurrence.type);
        setRecurrenceInterval(editingChore.recurrence.interval);
        setRecurrenceEndDate(editingChore.recurrence.endDate?.split('T')[0] || '');
        setRecurrenceDays(editingChore.recurrence.daysOfWeek || []);
      }
    } else {
      resetForm();
      if (initialDate) {
        setDueDate(format(initialDate, 'yyyy-MM-dd'));
      }
    }
  }, [editingChore, initialDate, isOpen]);

  const resetForm = () => {
    setTitle('');
    setDescription('');
    setAssigneeId(null);
    setCategory(categories[0]?.name || '');
    setPriority('medium');
    setStatus('pending');
    setNotes('');
    setDueDate(format(new Date(), 'yyyy-MM-dd'));
    setIsRecurring(false);
    setRecurrenceType('weekly');
    setRecurrenceInterval(1);
    setRecurrenceEndDate('');
    setRecurrenceDays([]);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !dueDate || !category) return;

    const choreData: Omit<Chore, 'id' | 'createdAt'> = {
      title: title.trim(),
      description: description.trim() || undefined,
      assigneeId,
      category,
      priority,
      status,
      notes: notes.trim() || undefined,
      dueDate: new Date(dueDate).toISOString(),
      recurrence: isRecurring
        ? {
            type: recurrenceType,
            interval: recurrenceInterval,
            endDate: recurrenceEndDate ? new Date(recurrenceEndDate).toISOString() : undefined,
            daysOfWeek: recurrenceType === 'weekly' && recurrenceDays.length > 0 ? recurrenceDays : undefined,
          }
        : undefined,
    };

    if (editingChore) {
      updateChore(editingChore.id, choreData);
    } else {
      addChore(choreData);
    }

    onClose();
  };

  const toggleRecurrenceDay = (day: number) => {
    setRecurrenceDays(prev =>
      prev.includes(day) ? prev.filter(d => d !== day) : [...prev, day].sort()
    );
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl shadow-xl max-w-lg w-full max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-4 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">
            {editingChore ? 'Edit Chore' : 'Add New Chore'}
          </h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-4 space-y-4">
          {/* Title */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Title *
            </label>
            <input
              type="text"
              value={title}
              onChange={e => setTitle(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              placeholder="Enter chore title"
              required
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Description
            </label>
            <textarea
              value={description}
              onChange={e => setDescription(e.target.value)}
              rows={2}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              placeholder="Optional description"
            />
          </div>

          {/* Date and Assignee */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="flex items-center gap-1.5 text-sm font-medium text-gray-700 mb-1">
                <Calendar className="w-4 h-4" />
                Due Date *
              </label>
              <input
                type="date"
                value={dueDate}
                onChange={e => setDueDate(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                required
              />
            </div>

            <div>
              <label className="flex items-center gap-1.5 text-sm font-medium text-gray-700 mb-1">
                <User className="w-4 h-4" />
                Assignee
              </label>
              <select
                value={assigneeId || ''}
                onChange={e => setAssigneeId(e.target.value || null)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              >
                <option value="">Unassigned</option>
                {teamMembers.map(member => (
                  <option key={member.id} value={member.id}>
                    {member.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Category and Priority */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="flex items-center gap-1.5 text-sm font-medium text-gray-700 mb-1">
                <Tag className="w-4 h-4" />
                Category *
              </label>
              <select
                value={category}
                onChange={e => setCategory(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                required
              >
                <option value="">Select category</option>
                {categories.map(cat => (
                  <option key={cat.id} value={cat.name}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="flex items-center gap-1.5 text-sm font-medium text-gray-700 mb-1">
                <Flag className="w-4 h-4" />
                Priority
              </label>
              <select
                value={priority}
                onChange={e => setPriority(e.target.value as Chore['priority'])}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </div>
          </div>

          {/* Status (only for editing) */}
          {editingChore && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Status
              </label>
              <select
                value={status}
                onChange={e => setStatus(e.target.value as Chore['status'])}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              >
                <option value="pending">Pending</option>
                <option value="in-progress">In Progress</option>
                <option value="completed">Completed</option>
              </select>
            </div>
          )}

          {/* Recurrence */}
          <div className="space-y-3">
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={isRecurring}
                onChange={e => setIsRecurring(e.target.checked)}
                className="w-4 h-4 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500"
              />
              <span className="flex items-center gap-1.5 text-sm font-medium text-gray-700">
                <Repeat className="w-4 h-4" />
                Recurring chore
              </span>
            </label>

            {isRecurring && (
              <div className="pl-6 space-y-3 border-l-2 border-indigo-200">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm text-gray-600 mb-1">Repeat</label>
                    <select
                      value={recurrenceType}
                      onChange={e => setRecurrenceType(e.target.value as Recurrence['type'])}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-sm"
                    >
                      {RECURRENCE_TYPES.map(type => (
                        <option key={type.value} value={type.value}>
                          {type.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm text-gray-600 mb-1">Every</label>
                    <input
                      type="number"
                      min="1"
                      max="30"
                      value={recurrenceInterval}
                      onChange={e => setRecurrenceInterval(parseInt(e.target.value) || 1)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-sm"
                    />
                  </div>
                </div>

                {recurrenceType === 'weekly' && (
                  <div>
                    <label className="block text-sm text-gray-600 mb-2">On days</label>
                    <div className="flex gap-1">
                      {DAYS_OF_WEEK.map(day => (
                        <button
                          key={day.value}
                          type="button"
                          onClick={() => toggleRecurrenceDay(day.value)}
                          className={`w-9 h-9 text-xs font-medium rounded-lg transition-colors ${
                            recurrenceDays.includes(day.value)
                              ? 'bg-indigo-600 text-white'
                              : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                          }`}
                        >
                          {day.label}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                <div>
                  <label className="block text-sm text-gray-600 mb-1">End date (optional)</label>
                  <input
                    type="date"
                    value={recurrenceEndDate}
                    onChange={e => setRecurrenceEndDate(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-sm"
                  />
                </div>
              </div>
            )}
          </div>

          {/* Notes */}
          <div>
            <label className="flex items-center gap-1.5 text-sm font-medium text-gray-700 mb-1">
              <FileText className="w-4 h-4" />
              Notes
            </label>
            <textarea
              value={notes}
              onChange={e => setNotes(e.target.value)}
              rows={2}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              placeholder="Additional notes..."
            />
          </div>

          {/* Actions */}
          <div className="flex justify-end gap-3 pt-4 border-t border-gray-200">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg transition-colors"
            >
              {editingChore ? 'Save Changes' : 'Add Chore'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
