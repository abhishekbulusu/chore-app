import { useState } from 'react';
import { TeamMember } from '../../types';
import { useTeam } from '../../hooks/useTeam';
import { MemberForm } from './MemberForm';
import { Users, Plus, Edit2, Trash2, Mail, CheckCircle, Clock } from 'lucide-react';

export function TeamPanel() {
  const { teamMembers, addTeamMember, updateTeamMember, deleteTeamMember, membersWithStats, unassignedChoresCount } =
    useTeam();

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingMember, setEditingMember] = useState<TeamMember | null>(null);

  const handleAddMember = (member: Omit<TeamMember, 'id'>) => {
    addTeamMember(member);
  };

  const handleEditMember = (member: TeamMember) => {
    setEditingMember(member);
    setIsFormOpen(true);
  };

  const handleUpdateMember = (member: Omit<TeamMember, 'id'>) => {
    if (editingMember) {
      updateTeamMember(editingMember.id, member);
      setEditingMember(null);
    }
  };

  const handleDeleteMember = (id: string) => {
    if (confirm('Are you sure you want to remove this team member? Their assigned chores will become unassigned.')) {
      deleteTeamMember(id);
    }
  };

  const handleCloseForm = () => {
    setIsFormOpen(false);
    setEditingMember(null);
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
      <div className="p-4 border-b border-gray-200 bg-gray-50">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Users className="w-5 h-5 text-indigo-600" />
            <h2 className="font-semibold text-gray-900">Team Members</h2>
            <span className="px-2 py-0.5 text-xs font-medium bg-indigo-100 text-indigo-700 rounded-full">
              {teamMembers.length}
            </span>
          </div>
          <button
            onClick={() => setIsFormOpen(true)}
            className="flex items-center gap-1 px-3 py-1.5 text-sm font-medium text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors"
          >
            <Plus className="w-4 h-4" />
            Add
          </button>
        </div>
      </div>

      <div className="divide-y divide-gray-100">
        {membersWithStats.length === 0 ? (
          <div className="p-6 text-center">
            <Users className="w-12 h-12 text-gray-300 mx-auto mb-3" />
            <p className="text-gray-500 text-sm">No team members yet.</p>
            <p className="text-gray-400 text-xs mt-1">Add team members to assign chores to them.</p>
          </div>
        ) : (
          membersWithStats.map(member => (
            <div key={member.id} className="p-3 hover:bg-gray-50 transition-colors">
              <div className="flex items-center gap-3">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-white font-semibold shrink-0"
                  style={{ backgroundColor: member.color }}
                >
                  {member.name.charAt(0).toUpperCase()}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-gray-900 truncate">{member.name}</p>
                  {member.email && (
                    <p className="text-xs text-gray-500 flex items-center gap-1 truncate">
                      <Mail className="w-3 h-3" />
                      {member.email}
                    </p>
                  )}
                  <div className="flex items-center gap-3 mt-1 text-xs">
                    <span className="flex items-center gap-1 text-gray-500">
                      <Clock className="w-3 h-3" />
                      {member.activeChores} active
                    </span>
                    <span className="flex items-center gap-1 text-green-600">
                      <CheckCircle className="w-3 h-3" />
                      {member.completedChores} done
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  <button
                    onClick={() => handleEditMember(member)}
                    className="p-1.5 text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 rounded transition-colors"
                    title="Edit"
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleDeleteMember(member.id)}
                    className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded transition-colors"
                    title="Remove"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))
        )}

        {unassignedChoresCount > 0 && (
          <div className="p-3 bg-yellow-50">
            <p className="text-sm text-yellow-700">
              <span className="font-medium">{unassignedChoresCount}</span> unassigned{' '}
              {unassignedChoresCount === 1 ? 'chore' : 'chores'}
            </p>
          </div>
        )}
      </div>

      <MemberForm
        isOpen={isFormOpen}
        onClose={handleCloseForm}
        onSubmit={editingMember ? handleUpdateMember : handleAddMember}
        editingMember={editingMember}
      />
    </div>
  );
}
