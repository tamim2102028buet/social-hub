import React, { useState } from 'react';
import { SearchIcon, UsersIcon, PlusIcon } from '../icons/Icons';

const dummyGroups = [
    { id: 1, name: 'BUET CSE \'21 Hub', members: 250, coverUrl: 'https://picsum.photos/seed/cse21/400/150', isMember: true },
    { id: 2, name: 'Robotics Enthusiasts', members: 120, coverUrl: 'https://picsum.photos/seed/robotics_group/400/150', isMember: false },
    { id: 3, name: 'Book Club BUET', members: 85, coverUrl: 'https://picsum.photos/seed/books_group/400/150', isMember: true },
    { id: 4, name: 'Competitive Programmers', members: 180, coverUrl: 'https://picsum.photos/seed/cp_group/400/150', isMember: false },
    { id: 5, name: 'Movie Addicts Circle', members: 300, coverUrl: 'https://picsum.photos/seed/movie_group/400/150', isMember: false },
    { id: 6, name: 'Startup Brainstorming', members: 75, coverUrl: 'https://picsum.photos/seed/startup_group/400/150', isMember: true },
];

const GroupCard: React.FC<{ group: typeof dummyGroups[0] }> = ({ group }) => (
    <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm overflow-hidden flex flex-col">
        <img src={group.coverUrl} alt={`${group.name} cover`} className="h-28 w-full object-cover" />
        <div className="p-4 flex-grow flex flex-col">
            <h3 className="font-bold text-lg text-slate-800 dark:text-slate-100">{group.name}</h3>
            <div className="flex items-center text-sm text-slate-500 dark:text-slate-400 mt-1">
                <UsersIcon className="w-4 h-4 mr-1.5" />
                <span>{group.members} members</span>
            </div>
            <div className="mt-4 flex-grow"></div>
            <button className={`w-full font-semibold px-4 py-2 rounded-lg text-sm transition-colors ${
                group.isMember 
                ? 'bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-300'
                : 'bg-blue-500 text-white hover:bg-blue-600'
            }`}>
                {group.isMember ? 'View Group' : 'Join Group'}
            </button>
        </div>
    </div>
);


const CreateGroupModal: React.FC<{ onClose: () => void }> = ({ onClose }) => (
    <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
        <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl p-6 max-w-md w-full">
            <h2 className="text-xl font-bold mb-4">Create a New Group</h2>
            <p className="text-slate-600 dark:text-slate-300">This is a placeholder for the group creation form.</p>
            <div className="mt-6 flex justify-end gap-3">
                <button onClick={onClose} className="bg-slate-200 dark:bg-slate-600 text-slate-700 dark:text-slate-200 font-bold py-2 px-4 rounded-lg">Cancel</button>
                <button onClick={onClose} className="bg-blue-500 text-white font-bold py-2 px-4 rounded-lg">Create</button>
            </div>
        </div>
    </div>
);


const Groups: React.FC = () => {
    const [activeTab, setActiveTab] = useState('discover');
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

    const myGroups = dummyGroups.filter(g => g.isMember);
    const discoverGroups = dummyGroups;

    const tabs = [
        { id: 'discover', label: 'Discover Groups' },
        { id: 'my-groups', label: 'My Groups' },
    ];
    
    const displayedGroups = activeTab === 'my-groups' ? myGroups : discoverGroups;

    return (
        <>
            {isCreateModalOpen && <CreateGroupModal onClose={() => setIsCreateModalOpen(false)} />}
            <div className="space-y-6">
                <div className="bg-white dark:bg-slate-800 p-4 rounded-2xl shadow-sm">
                    <div className="flex flex-col md:flex-row justify-between md:items-center gap-4">
                        <div>
                            <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100">Groups</h2>
                            <p className="text-slate-600 dark:text-slate-300 mt-1">Find and connect with communities.</p>
                        </div>
                        <button onClick={() => setIsCreateModalOpen(true)} className="bg-blue-500 text-white font-bold py-2.5 px-6 rounded-lg hover:bg-blue-600 transition-colors flex items-center justify-center gap-2 shrink-0">
                            <PlusIcon className="w-5 h-5" />
                            <span>Create Group</span>
                        </button>
                    </div>
                    <div className="mt-6 flex flex-col md:flex-row gap-4">
                        <div className="relative flex-grow">
                            <input type="text" placeholder="Search for groups..." className="w-full p-3 pl-10 bg-slate-100 dark:bg-slate-700/50 rounded-lg border-transparent focus:ring-2 focus:ring-blue-500" />
                            <SearchIcon className="absolute w-5 h-5 left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                        </div>
                        <div className="bg-slate-100 dark:bg-slate-700/50 p-1 rounded-lg flex items-center space-x-1 flex-wrap justify-center">
                            {tabs.map(tab => (
                                <button
                                    key={tab.id}
                                    onClick={() => setActiveTab(tab.id)}
                                    className={`px-4 py-1.5 text-sm font-semibold rounded-md transition-colors ${
                                        activeTab === tab.id
                                        ? 'bg-white dark:bg-slate-800 shadow-sm text-slate-800 dark:text-slate-100'
                                        : 'text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600'
                                    }`}
                                >
                                    {tab.label}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                    {displayedGroups.map(group => (
                        <GroupCard key={group.id} group={group} />
                    ))}
                </div>
            </div>
        </>
    );
};

export default Groups;