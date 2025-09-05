import React, { useState } from 'react';
import FileManager from '../sidebar-right/FileManager';
import StudyArchive from './StudyArchive';
import { FolderIcon } from '../icons/Icons';
import { ArchiveIcon } from '../icons/Icons2';

const TabButton: React.FC<{ label: string; icon: React.ReactNode; isActive: boolean; onClick: () => void; }> = ({ label, icon, isActive, onClick }) => (
    <button
        onClick={onClick}
        className={`flex items-center justify-center gap-3 px-5 py-3 text-sm font-semibold rounded-t-lg transition-colors w-full sm:w-auto border-b-2 ${
            isActive
            ? 'border-blue-500 text-blue-600 dark:text-blue-400'
            : 'border-transparent text-slate-500 dark:text-slate-400 hover:border-slate-300 dark:hover:border-slate-600 hover:text-slate-700 dark:hover:text-slate-200'
        }`}
        aria-pressed={isActive}
    >
        {icon}
        <span>{label}</span>
    </button>
);

const ResourcesPage: React.FC = () => {
    const [activeTab, setActiveTab] = useState('personal'); // Default to personal files

    return (
        <div className="space-y-6">
            <div className="bg-white dark:bg-slate-800 p-4 pb-0 rounded-2xl shadow-sm">
                <div className="px-2">
                   <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mb-2">Files & Archive</h2>
                    <p className="text-slate-600 dark:text-slate-300 mb-4">
                        Manage your personal files or explore the collaborative community archive.
                    </p>
                </div>
                <div className="flex border-b border-slate-200 dark:border-slate-700">
                    <TabButton
                        label="My Personal Files"
                        icon={<FolderIcon className="w-5 h-5" />}
                        isActive={activeTab === 'personal'}
                        onClick={() => setActiveTab('personal')}
                    />
                    <TabButton
                        label="Community Study Archive"
                        icon={<ArchiveIcon className="w-5 h-5" />}
                        isActive={activeTab === 'archive'}
                        onClick={() => setActiveTab('archive')}
                    />
                </div>
            </div>

            <div>
                {activeTab === 'personal' && <FileManager />}
                {activeTab === 'archive' && <StudyArchive />}
            </div>
        </div>
    );
};

export default ResourcesPage;