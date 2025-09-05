import React from 'react';
import { HomeIcon, SearchIcon, BellIcon, CogIcon, LibraryIcon, MessageIcon, GamingIcon, StudyBuddyIcon, PlayIcon, FolderIcon, UsersGroupIcon, UsersIcon, GraduationCapIcon, ShoppingBagIcon, BookmarkIcon } from './icons/Icons';
import { ArchiveIcon } from './icons/Icons2';

interface NavItemProps {
  icon: React.ReactNode;
  label: string;
  active?: boolean;
  onClick: () => void;
  disabled?: boolean;
}

const NavItem: React.FC<NavItemProps> = ({ icon, label, active, onClick, disabled }) => (
  <li
    onClick={!disabled ? onClick : undefined}
    aria-disabled={disabled}
    className={`flex items-center space-x-4 p-3 rounded-lg cursor-pointer transition-colors duration-200 ${
      disabled 
        ? 'text-slate-400 dark:text-slate-500 cursor-not-allowed font-medium'
        : active
        ? 'bg-blue-100 text-blue-600 font-semibold dark:bg-blue-900/50 dark:text-blue-400'
        : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 font-medium'
    }`}
  >
    {icon}
    <span>{label}</span>
  </li>
);

// FIX: Updated currentUser prop type to use `avatar` and `bg` for consistency.
interface SidebarProps {
  activeView: string;
  onNavigate: (view: string) => void;
  currentUser: {
    avatar: string;
    bg: string;
  };
}

const Sidebar: React.FC<SidebarProps> = ({ activeView, onNavigate, currentUser }) => {

  const ProfileAvatar = () => (
    // FIX: Updated to use `currentUser.bg` and `currentUser.avatar`
    <div className={`w-6 h-6 rounded-full ${currentUser.bg} flex items-center justify-center text-white text-xs font-bold ring-2 ring-offset-2 ring-offset-white dark:ring-offset-slate-800 transition-all ${activeView === 'Profile' ? 'ring-blue-500' : 'ring-transparent'}`}>
        {currentUser.avatar}
    </div>
  );

  const navItems: { label: string; icon: React.ReactNode; disabled?: boolean }[] = [
    { label: 'Home', icon: <HomeIcon className="w-6 h-6" /> },
    { label: 'My University', icon: <LibraryIcon className="w-6 h-6" /> },
    { label: 'Notifications', icon: <BellIcon className="w-6 h-6" /> },
    { label: 'Messages', icon: <MessageIcon className="w-6 h-6" /> },
    { label: 'Files & Archive', icon: <FolderIcon className="w-6 h-6" /> },
    { label: 'Study Helper AI', icon: <StudyBuddyIcon className="w-6 h-6" />, disabled: true },
    { label: 'Tuition', icon: <GraduationCapIcon className="w-6 h-6" />, disabled: true },
    { label: 'Group', icon: <UsersGroupIcon className="w-6 h-6" /> },
    { label: 'Videos', icon: <PlayIcon className="w-6 h-6" />, disabled: true },
    { label: 'Friends', icon: <UsersIcon className="w-6 h-6" /> },
    { label: 'Student Store', icon: <ShoppingBagIcon className="w-6 h-6" />, disabled: true },
    { label: 'Profile', icon: <ProfileAvatar /> },
    { label: 'Settings', icon: <CogIcon className="w-6 h-6" /> },
  ];

  return (
    <aside className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm pt-5 px-4 pb-4 lg:px-6 lg:pb-6 transition-colors duration-300 lg:w-64">
      <div className="flex justify-between items-center pb-6 border-b border-slate-200 dark:border-slate-700 px-2">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white px-3 py-1.5 rounded-lg">SocialHub</h1>
        <div 
            onClick={() => onNavigate('Gaming')} 
            className={`p-2 rounded-lg cursor-pointer transition-colors duration-200 bg-blue-100 dark:bg-blue-900/50 ${
            activeView === 'Gaming'
                ? 'text-blue-600 dark:text-blue-400'
                : 'text-slate-600 dark:text-slate-400 hover:text-blue-500 dark:hover:text-blue-400'
            }`}
            title="Gaming Hub"
            aria-label="Open Gaming Hub"
            role="button"
        >
            <GamingIcon className="w-7 h-7" />
        </div>
      </div>
      <nav className="mt-6">
        <ul className="space-y-2">
          {navItems.map((item) => (
            <NavItem
              key={item.label}
              icon={item.icon}
              label={item.label}
              active={activeView === item.label}
              onClick={() => onNavigate(item.label)}
              disabled={item.disabled}
            />
          ))}
        </ul>
      </nav>
    </aside>
  );
};

export default Sidebar;