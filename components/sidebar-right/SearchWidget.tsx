import React from 'react';
import { SearchIcon } from '../icons/Icons';

interface SearchWidgetProps {
  onNavigate: (view: string) => void;
}

const SearchWidget: React.FC<SearchWidgetProps> = ({ onNavigate }) => {
  return (
    <button
      onClick={() => onNavigate('Search')}
      className="w-full bg-white dark:bg-slate-800 p-3 rounded-2xl shadow-sm cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors duration-300 flex items-center text-left"
      aria-label="Search SocialHub"
    >
      <SearchIcon className="w-5 h-5 text-slate-400 flex-shrink-0" />
      <span className="ml-3 font-medium text-slate-400 dark:text-slate-500">Search SocialHub...</span>
    </button>
  );
};

export default SearchWidget;