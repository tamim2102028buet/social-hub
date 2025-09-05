
import React, { useState, useMemo } from 'react';
import { SearchIcon, PlusIcon } from '../icons/Icons';
import { TrashIcon } from '../icons/Icons2';

interface User {
  id: number;
  name: string;
  username: string;
  avatar: string;
  bg: string;
}

interface Group {
  id: number;
  name: string;
  members: number[];
  adminId: number;
}

interface GroupSettingsModalProps {
  group: Group;
  allUsers: User[];
  onClose: () => void;
  onMemberChange: (groupId: number, newMembers: number[]) => void;
}

const GroupSettingsModal: React.FC<GroupSettingsModalProps> = ({ group, allUsers, onClose, onMemberChange }) => {
    const [searchTerm, setSearchTerm] = useState('');
    const [isAdding, setIsAdding] = useState(false);

    const groupMembers = useMemo(() => allUsers.filter(u => group.members.includes(u.id)), [allUsers, group.members]);
    
    const potentialNewMembers = useMemo(() => 
        allUsers.filter(u => 
            !group.members.includes(u.id) &&
            (searchTerm ? u.name.toLowerCase().includes(searchTerm.toLowerCase()) : true)
        ), 
    [allUsers, group.members, searchTerm]);

    const handleRemoveMember = (userId: number) => {
        if (userId === group.adminId) {
            alert("Cannot remove the group admin.");
            return;
        }
        const newMembers = group.members.filter(id => id !== userId);
        onMemberChange(group.id, newMembers);
    };

    const handleAddMember = (userId: number) => {
        const newMembers = [...group.members, userId];
        onMemberChange(group.id, newMembers);
        setIsAdding(false);
    };

    return (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
            <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl w-full max-w-md flex flex-col max-h-[90vh]">
                <header className="p-4 border-b border-slate-200 dark:border-slate-700 flex justify-between items-center shrink-0">
                    <div>
                        <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100">{group.name}</h2>
                        <p className="text-sm text-slate-500 dark:text-slate-400">Manage Members</p>
                    </div>
                    <button onClick={onClose} className="text-3xl font-light text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 p-1">&times;</button>
                </header>
                
                <main className="p-4 flex-grow overflow-y-auto">
                    {isAdding ? (
                        <div>
                            <div className="relative mb-4">
                                <input
                                    type="text"
                                    placeholder="Search for people to add..."
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    className="w-full p-2.5 pl-10 bg-slate-100 dark:bg-slate-700/50 rounded-lg border-transparent focus:ring-2 focus:ring-blue-500"
                                />
                                <SearchIcon className="absolute w-5 h-5 left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                            </div>
                            <div className="space-y-2">
                                {potentialNewMembers.map(user => (
                                     <div key={user.id} className="flex items-center p-2 hover:bg-slate-50 dark:hover:bg-slate-700/50 rounded-lg">
                                        <div className={`w-9 h-9 rounded-full ${user.bg} flex-shrink-0 flex items-center justify-center text-white font-bold mr-3`}>{user.avatar}</div>
                                        <span className="font-semibold">{user.name}</span>
                                        <button onClick={() => handleAddMember(user.id)} className="ml-auto text-sm font-semibold bg-blue-100 text-blue-600 px-3 py-1 rounded-lg">Add</button>
                                     </div>
                                ))}
                            </div>
                        </div>
                    ) : (
                        <div className="space-y-2">
                            <h3 className="font-bold mb-2">{group.members.length} Members</h3>
                            {groupMembers.map(user => (
                                <div key={user.id} className="flex items-center p-2 hover:bg-slate-50 dark:hover:bg-slate-700/50 rounded-lg">
                                    <div className={`w-9 h-9 rounded-full ${user.bg} flex-shrink-0 flex items-center justify-center text-white font-bold mr-3`}>{user.avatar}</div>
                                    <div>
                                        <p className="font-semibold">{user.name}</p>
                                        {user.id === group.adminId && <span className="text-xs font-bold text-blue-500">Admin</span>}
                                    </div>
                                    {user.id !== group.adminId && (
                                        <button onClick={() => handleRemoveMember(user.id)} className="ml-auto p-2 text-slate-400 hover:text-red-500 rounded-full"><TrashIcon className="w-4 h-4"/></button>
                                    )}
                                </div>
                            ))}
                        </div>
                    )}
                </main>

                <footer className="p-4 border-t border-slate-200 dark:border-slate-700 flex justify-between">
                    {isAdding ? (
                        <button onClick={() => { setIsAdding(false); setSearchTerm(''); }} className="bg-slate-200 dark:bg-slate-600 font-bold py-2 px-4 rounded-lg">Back to Members</button>
                    ) : (
                        <button onClick={() => setIsAdding(true)} className="bg-blue-500 text-white font-bold py-2 px-4 rounded-lg flex items-center gap-2"><PlusIcon className="w-5 h-5"/> Add Member</button>
                    )}
                    <button onClick={onClose} className="bg-slate-200 dark:bg-slate-600 font-bold py-2 px-4 rounded-lg">Done</button>
                </footer>
            </div>
        </div>
    );
};

export default GroupSettingsModal;
