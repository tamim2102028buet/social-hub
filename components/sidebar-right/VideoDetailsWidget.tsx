import React from 'react';
import { BookmarkIcon, ClockIcon } from '../icons/Icons';

const playlists = [
    { name: 'Machine Learning 101', icon: <BookmarkIcon className="w-5 h-5 text-purple-500" /> },
    { name: 'Campus Life Vlogs', icon: <BookmarkIcon className="w-5 h-5 text-pink-500" /> },
    { name: 'Exam Preparation', icon: <BookmarkIcon className="w-5 h-5 text-blue-500" /> },
];

const watchLater = [
    { title: 'Advanced Calculus - Lecture 5', author: 'Math Department' },
    { title: 'Career Fair Highlights', author: 'Placement Office' },
];

const VideoDetailsWidget: React.FC = () => {
    return (
        <aside className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm space-y-8 transition-colors duration-300">
            {/* Watch Later Section */}
            <div>
                <h3 className="font-bold text-lg mb-4 text-slate-800 dark:text-slate-100">Watch Later</h3>
                <ul className="space-y-3">
                    {watchLater.map((item, index) => (
                        <li key={index} onClick={() => alert(`Opening video: "${item.title}"`)} className="flex items-center space-x-3 cursor-pointer group">
                             <div className="p-1.5 bg-slate-100 dark:bg-slate-700 rounded-full flex-shrink-0 flex items-center justify-center">
                                <ClockIcon className="w-4 h-4 text-slate-500 dark:text-slate-400" />
                            </div>
                            <div className="overflow-hidden">
                                <p className="font-semibold text-sm text-slate-700 dark:text-slate-200 group-hover:text-blue-500 truncate">{item.title}</p>
                                <p className="text-xs text-slate-500 dark:text-slate-400">{item.author}</p>
                            </div>
                        </li>
                    ))}
                </ul>
            </div>

            {/* Playlists Section */}
            <div>
                <h3 className="font-bold text-lg mb-4 text-slate-800 dark:text-slate-100">Your Playlists</h3>
                 <ul className="space-y-3">
                    {playlists.map((item) => (
                        <li key={item.name} onClick={() => alert(`Opening playlist: "${item.name}"`)} className="flex items-center space-x-3 cursor-pointer group">
                             <div className="p-1.5 bg-slate-100 dark:bg-slate-700 rounded-full flex-shrink-0 flex items-center justify-center">
                                {item.icon}
                            </div>
                            <p className="font-semibold text-sm text-slate-700 dark:text-slate-200 group-hover:text-blue-500 truncate">{item.name}</p>
                        </li>
                    ))}
                </ul>
            </div>
        </aside>
    );
};

export default VideoDetailsWidget;