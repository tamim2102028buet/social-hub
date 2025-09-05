import React, { useState } from 'react';
import { CalendarIcon, TagIcon, UsersGroupIcon, DocumentTextIcon, ClockIcon, PlusIcon } from '../icons/Icons';
import { AnnouncementIcon, BriefcaseIcon } from '../icons/Icons2';
import Marketplace from './Marketplace';
import Clubs from './Clubs';
import Careers from './Careers';
import NoticeBoard from './NoticeBoard';
import EventPage from './EventPage.tsx';
import CRCorner from './CRCorner';
import AcademicTimeline from './AcademicTimeline';
import TeachersCorner from './TeachersCorner';

const TabButton: React.FC<{ label: string; icon: React.ReactNode; isActive: boolean; onClick: () => void; }> = ({ label, icon, isActive, onClick }) => (
    <button
        onClick={onClick}
        className={`flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold rounded-lg transition-colors w-full ${
            isActive
            ? 'bg-blue-500 text-white shadow'
            : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700'
        }`}
        aria-pressed={isActive}
    >
        {icon}
        <span>{label}</span>
    </button>
);

interface MyUniversityPageProps {
  onTabChange: (tabName: string) => void;
  onAddGroupMessage: (groupId: number, text: string) => void;
}

const MyUniversityPage: React.FC<MyUniversityPageProps> = ({ onTabChange, onAddGroupMessage }) => {
    const [activeTab, setActiveTab] = useState('Events');

    React.useEffect(() => {
        onTabChange(activeTab);
    }, [activeTab, onTabChange]);

    const tabs = [
        { name: 'Teachers\' Corner', icon: <BriefcaseIcon className="w-5 h-5" /> },
        { name: 'Events', icon: <CalendarIcon className="w-5 h-5" /> },
        { name: 'Notice Board', icon: <DocumentTextIcon className="w-5 h-5" /> },
        { name: 'Academic Timeline', icon: <ClockIcon className="w-5 h-5" /> },
        { name: 'CR Corner', icon: <AnnouncementIcon className="w-5 h-5" /> },
        { name: 'Marketplace', icon: <TagIcon className="w-5 h-5" /> },
        { name: 'Clubs', icon: <UsersGroupIcon className="w-5 h-5" /> },
        { name: 'More', icon: <PlusIcon className="w-5 h-5" /> },
    ];

    const renderContent = () => {
        switch (activeTab) {
          case 'Notice Board':
            return <NoticeBoard />;
          case 'Academic Timeline':
            return <AcademicTimeline />;
          case 'CR Corner':
            return <CRCorner onAddGroupMessage={onAddGroupMessage} />;
          case 'Teachers\' Corner':
            return <TeachersCorner />;
          case 'Marketplace':
            return <Marketplace />;
          case 'Clubs':
            return <Clubs />;
          case 'More':
            return <Careers />;
          case 'Events':
          default:
            return <EventPage />;
        }
    };

    return (
        <div className="space-y-6">
            <div className="bg-white dark:bg-slate-800 p-4 rounded-2xl shadow-sm transition-colors duration-300">
                <div className="flex items-center gap-4">
                    <img src="https://i.ibb.co/3782bww/buet-logo.png" alt="BUET Logo" className="h-10 w-10 object-contain" />
                    <div>
                        <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100">Bangladesh University of Engineering and Technology</h2>
                        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">There is always something exciting happening in BUET</p>
                    </div>
                </div>
            </div>
            
            <div className="bg-white dark:bg-slate-800 p-2 rounded-2xl shadow-sm">
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {tabs.map(tab => (
                        <TabButton
                            key={tab.name}
                            label={tab.name}
                            icon={tab.icon}
                            isActive={activeTab === tab.name}
                            onClick={() => setActiveTab(tab.name)}
                        />
                    ))}
                </div>
            </div>

            <div className="mt-6">
              {renderContent()}
            </div>
        </div>
    );
};

export default MyUniversityPage;