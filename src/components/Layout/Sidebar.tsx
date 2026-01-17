import { useState } from 'react';
import { TeamPanel } from '../Team/TeamPanel';
import { useApp } from '../../context/AppContext';
import { Tag, Plus, Edit2, Trash2, ChevronDown, ChevronRight } from 'lucide-react';

interface SidebarProps {
  selectedCategories: string[];
  onCategoryToggle: (category: string) => void;
  selectedMembers: string[];
  onMemberToggle: (memberId: string) => void;
}

export function Sidebar({
  selectedCategories,
  onCategoryToggle,
  selectedMembers,
  onMemberToggle,
}: SidebarProps) {
  const { categories, addCategory, updateCategory, deleteCategory, teamMembers } = useApp();
  const [isCategoriesOpen, setIsCategoriesOpen] = useState(true);
  const [isMembersFilterOpen, setIsMembersFilterOpen] = useState(true);
  const [isAddingCategory, setIsAddingCategory] = useState(false);
  const [newCategoryName, setNewCategoryName] = useState('');
  const [newCategoryColor, setNewCategoryColor] = useState('#6366f1');
  const [editingCategory, setEditingCategory] = useState<string | null>(null);

  const handleAddCategory = () => {
    if (newCategoryName.trim()) {
      addCategory({ name: newCategoryName.trim(), color: newCategoryColor });
      setNewCategoryName('');
      setNewCategoryColor('#6366f1');
      setIsAddingCategory(false);
    }
  };

  const handleDeleteCategory = (id: string, name: string) => {
    if (confirm(`Are you sure you want to delete the "${name}" category?`)) {
      deleteCategory(id);
      if (selectedCategories.includes(name)) {
        onCategoryToggle(name);
      }
    }
  };

  return (
    <aside className="w-80 shrink-0 space-y-4 overflow-y-auto scrollbar-thin">
      {/* Categories Filter */}
      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
        <button
          onClick={() => setIsCategoriesOpen(!isCategoriesOpen)}
          className="w-full p-4 flex items-center justify-between bg-gray-50 border-b border-gray-200"
        >
          <div className="flex items-center gap-2">
            <Tag className="w-5 h-5 text-indigo-600" />
            <h2 className="font-semibold text-gray-900">Categories</h2>
            <span className="px-2 py-0.5 text-xs font-medium bg-indigo-100 text-indigo-700 rounded-full">
              {categories.length}
            </span>
          </div>
          {isCategoriesOpen ? (
            <ChevronDown className="w-5 h-5 text-gray-400" />
          ) : (
            <ChevronRight className="w-5 h-5 text-gray-400" />
          )}
        </button>

        {isCategoriesOpen && (
          <div className="p-2">
            <div className="space-y-1">
              {categories.map(category => (
                <div
                  key={category.id}
                  className="flex items-center gap-2 p-2 rounded-lg hover:bg-gray-50 group"
                >
                  {editingCategory === category.id ? (
                    <div className="flex-1 flex items-center gap-2">
                      <input
                        type="color"
                        value={category.color}
                        onChange={e => updateCategory(category.id, { color: e.target.value })}
                        className="w-6 h-6 rounded cursor-pointer"
                      />
                      <input
                        type="text"
                        defaultValue={category.name}
                        onBlur={e => {
                          if (e.target.value.trim()) {
                            updateCategory(category.id, { name: e.target.value.trim() });
                          }
                          setEditingCategory(null);
                        }}
                        onKeyDown={e => {
                          if (e.key === 'Enter') {
                            (e.target as HTMLInputElement).blur();
                          }
                        }}
                        className="flex-1 px-2 py-1 text-sm border border-gray-300 rounded"
                        autoFocus
                      />
                    </div>
                  ) : (
                    <>
                      <label className="flex-1 flex items-center gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={selectedCategories.includes(category.name)}
                          onChange={() => onCategoryToggle(category.name)}
                          className="w-4 h-4 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500"
                        />
                        <span
                          className="w-3 h-3 rounded-full shrink-0"
                          style={{ backgroundColor: category.color }}
                        />
                        <span className="text-sm text-gray-700 truncate">{category.name}</span>
                      </label>
                      <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button
                          onClick={() => setEditingCategory(category.id)}
                          className="p-1 text-gray-400 hover:text-indigo-600 rounded"
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => handleDeleteCategory(category.id, category.name)}
                          className="p-1 text-gray-400 hover:text-red-600 rounded"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </>
                  )}
                </div>
              ))}
            </div>

            {isAddingCategory ? (
              <div className="mt-2 p-2 bg-gray-50 rounded-lg space-y-2">
                <div className="flex items-center gap-2">
                  <input
                    type="color"
                    value={newCategoryColor}
                    onChange={e => setNewCategoryColor(e.target.value)}
                    className="w-6 h-6 rounded cursor-pointer"
                  />
                  <input
                    type="text"
                    value={newCategoryName}
                    onChange={e => setNewCategoryName(e.target.value)}
                    placeholder="Category name"
                    className="flex-1 px-2 py-1 text-sm border border-gray-300 rounded"
                    autoFocus
                  />
                </div>
                <div className="flex justify-end gap-2">
                  <button
                    onClick={() => setIsAddingCategory(false)}
                    className="px-2 py-1 text-xs text-gray-600 hover:bg-gray-200 rounded"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleAddCategory}
                    className="px-2 py-1 text-xs text-white bg-indigo-600 hover:bg-indigo-700 rounded"
                  >
                    Add
                  </button>
                </div>
              </div>
            ) : (
              <button
                onClick={() => setIsAddingCategory(true)}
                className="w-full mt-2 flex items-center justify-center gap-1 px-3 py-2 text-sm text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors"
              >
                <Plus className="w-4 h-4" />
                Add Category
              </button>
            )}
          </div>
        )}
      </div>

      {/* Members Filter */}
      {teamMembers.length > 0 && (
        <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
          <button
            onClick={() => setIsMembersFilterOpen(!isMembersFilterOpen)}
            className="w-full p-4 flex items-center justify-between bg-gray-50 border-b border-gray-200"
          >
            <h2 className="font-semibold text-gray-900">Filter by Assignee</h2>
            {isMembersFilterOpen ? (
              <ChevronDown className="w-5 h-5 text-gray-400" />
            ) : (
              <ChevronRight className="w-5 h-5 text-gray-400" />
            )}
          </button>

          {isMembersFilterOpen && (
            <div className="p-2 space-y-1">
              {teamMembers.map(member => (
                <label
                  key={member.id}
                  className="flex items-center gap-2 p-2 rounded-lg hover:bg-gray-50 cursor-pointer"
                >
                  <input
                    type="checkbox"
                    checked={selectedMembers.includes(member.id)}
                    onChange={() => onMemberToggle(member.id)}
                    className="w-4 h-4 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500"
                  />
                  <span
                    className="w-6 h-6 rounded-full flex items-center justify-center text-white text-xs font-medium shrink-0"
                    style={{ backgroundColor: member.color }}
                  >
                    {member.name.charAt(0).toUpperCase()}
                  </span>
                  <span className="text-sm text-gray-700 truncate">{member.name}</span>
                </label>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Team Panel */}
      <TeamPanel />
    </aside>
  );
}
