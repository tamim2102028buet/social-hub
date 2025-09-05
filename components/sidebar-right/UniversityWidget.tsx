import React from 'react';
import { BookOpenIcon, CalendarIcon, ChartBarIcon, UsersIcon, LibraryIcon, LinkIcon, FacultyIcon, DesktopComputerIcon, NewspaperIcon, CurrencyDollarIcon, UsersGroupIcon, CogIcon, DocumentTextIcon } from '../icons/Icons';
import { GlobeAltIcon, ShieldCheckIcon, BusIcon, BuildingOfficeIcon, TrophyIcon, BriefcaseIcon } from '../icons/Icons2';

interface QuickLinkProps {
  icon: React.ReactNode;
  label: string;
  onClick: () => void;
}

const QuickLink: React.FC<QuickLinkProps> = ({ icon, label, onClick }) => (
  <li onClick={onClick} className="group flex items-center space-x-4 p-3 rounded-lg cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-700/50 transition-colors duration-200">
    {icon}
    <span className="font-medium text-slate-600 dark:text-slate-300 group-hover:text-slate-800 dark:group-hover:text-slate-100 transition-colors">
      {label}
    </span>
  </li>
);


const UniversityWidget: React.FC = () => {
  
  const handleLinkClick = (label: string) => {
    alert(`Navigating to ${label}... (This is a demo)`);
  };
  
  const quickLinks = [
    { label: 'Course Materials', icon: <BookOpenIcon className="w-6 h-6 text-blue-500" /> },
    { label: 'Class Schedule', icon: <CalendarIcon className="w-6 h-6 text-green-500" /> },
    { label: 'Results', icon: <ChartBarIcon className="w-6 h-6 text-yellow-500" /> },
    { label: 'Classmates', icon: <UsersIcon className="w-6 h-6 text-purple-500" /> },
    { label: 'Library Portal', icon: <LibraryIcon className="w-6 h-6 text-orange-500" /> },
    { label: 'Student Portal', icon: <LinkIcon className="w-6 h-6 text-red-500" /> },
    { label: 'Faculty Directory', icon: <FacultyIcon className="w-6 h-6 text-cyan-500" /> },
    { label: 'E-Learning', icon: <DesktopComputerIcon className="w-6 h-6 text-lime-500" /> },
    { label: 'University News', icon: <NewspaperIcon className="w-6 h-6 text-fuchsia-500" /> },
    { label: 'Financial Aid', icon: <CurrencyDollarIcon className="w-6 h-6 text-emerald-500" /> },
    { label: 'Alumni Network', icon: <UsersGroupIcon className="w-6 h-6 text-pink-500" /> },
    { label: 'Campus Map', icon: <GlobeAltIcon className="w-6 h-6 text-indigo-500" /> },
    { label: 'Sports Facilities', icon: <TrophyIcon className="w-6 h-6 text-amber-500" /> },
    { label: 'Health Services', icon: <ShieldCheckIcon className="w-6 h-6 text-rose-500" /> },
    { label: 'Career Services', icon: <BriefcaseIcon className="w-6 h-6 text-sky-500" /> },
    { label: 'Bus Schedule', icon: <BusIcon className="w-6 h-6 text-violet-500" /> },
    { label: 'IT Support', icon: <CogIcon className="w-6 h-6 text-teal-500" /> },
    { label: 'Research Grants', icon: <DocumentTextIcon className="w-6 h-6 text-orange-500" /> },
    { label: 'Student Housing', icon: <BuildingOfficeIcon className="w-6 h-6 text-stone-500" /> },
    { label: 'Academic Calendar', icon: <CalendarIcon className="w-6 h-6 text-green-500" /> },
  ];

  return (
    <aside className="bg-white dark:bg-slate-800 p-5 rounded-2xl shadow-sm space-y-4 transition-colors duration-300">
      <div className="flex items-center space-x-4 pb-4 border-b border-slate-200 dark:border-slate-700">
        <div className="p-3 bg-blue-100 dark:bg-blue-900/50 rounded-xl">
            <LibraryIcon className="w-10 h-10 text-blue-600 dark:text-blue-400" />
        </div>
        <div>
          <h3 className="font-bold text-2xl text-slate-800 dark:text-slate-100">BUET</h3>
          <p className="text-sm text-slate-500 dark:text-slate-400">ChE · 2102028</p>
        </div>
      </div>
      
      <div>
        <h3 className="font-bold text-lg mb-3 text-slate-800 dark:text-slate-100">Quick Links</h3>
        <ul className="space-y-1">
          {quickLinks.map((link) => (
            <QuickLink key={link.label} {...link} onClick={() => handleLinkClick(link.label)} />
          ))}
        </ul>
      </div>
    </aside>
  );
};

export default UniversityWidget;