import React, { useState } from 'react';
import { SearchIcon, UsersIcon } from '../icons/Icons';

const dummyClubs = [
  {
    id: 1,
    name: 'BUET Debating Club',
    members: 150,
    category: 'Academic',
    motto: 'Logic, Eloquence, and Persuasion',
    imageUrl: 'https://picsum.photos/seed/debate/400/200',
    logoUrl: 'https://picsum.photos/seed/debatelogo/100/100',
  },
  {
    id: 2,
    name: 'BUET Photographic Society',
    members: 220,
    category: 'Arts & Culture',
    motto: 'Capturing Moments, Creating Art',
    imageUrl: 'https://picsum.photos/seed/photo/400/200',
    logoUrl: 'https://picsum.photos/seed/photologo/100/100',
  },
  {
    id: 3,
    name: 'IEEE BUET Student Branch',
    members: 300,
    category: 'Academic',
    motto: 'Advancing Technology for Humanity',
    imageUrl: 'https://picsum.photos/seed/ieee/400/200',
    logoUrl: 'https://picsum.photos/seed/ieeelogo/100/100',
  },
  {
    id: 4,
    name: 'BUET Drama Society',
    members: 85,
    category: 'Arts & Culture',
    motto: 'All the World\'s a Stage',
    imageUrl: 'https://picsum.photos/seed/drama/400/200',
    logoUrl: 'https://picsum.photos/seed/dramalogo/100/100',
  },
  {
    id: 5,
    name: 'BUET Sports Club',
    members: 450,
    category: 'Sports',
    motto: 'Strength, Unity, and Victory',
    imageUrl: 'https://picsum.photos/seed/sports/400/200',
    logoUrl: 'https://picsum.photos/seed/sportslogo/100/100',
  },
  {
    id: 6,
    name: 'BUET Environmental Watch',
    members: 120,
    category: 'Social',
    motto: 'For a Greener Tomorrow',
    imageUrl: 'https://picsum.photos/seed/env/400/200',
    logoUrl: 'https://picsum.photos/seed/envlogo/100/100',
  },
  {
    id: 7,
    name: 'BUET Music Club',
    members: 180,
    category: 'Arts & Culture',
    motto: 'Harmony in Diversity',
    imageUrl: 'https://picsum.photos/seed/music/400/200',
    logoUrl: 'https://picsum.photos/seed/musiclogo/100/100',
  },
  {
    id: 8,
    name: 'BUET Robotics Society',
    members: 95,
    category: 'Academic',
    motto: 'Building the Future',
    imageUrl: 'https://picsum.photos/seed/robotics/400/200',
    logoUrl: 'https://picsum.photos/seed/roboticslogo/100/100',
  },
];

const categories = ['All', 'Academic', 'Arts & Culture', 'Sports', 'Social'];

const ClubCard: React.FC<{ club: typeof dummyClubs[0] }> = ({ club }) => (
    <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm overflow-hidden flex flex-col">
        <div className="h-28 bg-cover bg-center" style={{ backgroundImage: `url(${club.imageUrl})` }}></div>
        <div className="p-4 flex-grow flex flex-col items-center text-center -mt-12">
            <img src={club.logoUrl} alt={`${club.name} logo`} className="w-20 h-20 rounded-full border-4 border-white dark:border-slate-800 shadow-md" />
            <h3 className="font-bold text-lg mt-3 text-slate-800 dark:text-slate-100">{club.name}</h3>
            <p className="text-sm italic text-slate-500 dark:text-slate-400 mt-1">"{club.motto}"</p>
            <div className="flex items-center text-sm text-slate-500 dark:text-slate-400 mt-3">
                <UsersIcon className="w-4 h-4 mr-1.5" />
                <span>{club.members} members</span>
            </div>
            <button onClick={() => alert(`Viewing details for ${club.name}`)} className="mt-4 w-full bg-blue-100 dark:bg-blue-900/50 text-blue-600 dark:text-blue-300 font-semibold px-4 py-2 rounded-lg hover:bg-blue-200 dark:hover:bg-blue-900 transition-colors text-sm">
                View Details
            </button>
        </div>
    </div>
);

const RegisterClubModal: React.FC<{ onClose: () => void }> = ({ onClose }) => (
    <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
        <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl p-6 max-w-md w-full">
            <h2 className="text-xl font-bold mb-4">Register a New Club</h2>
            <p className="text-slate-600 dark:text-slate-300">This is a placeholder form for registering a new club or society.</p>
            <div className="mt-6 flex justify-end gap-3">
                <button onClick={onClose} className="bg-slate-200 dark:bg-slate-600 text-slate-700 dark:text-slate-200 font-bold py-2 px-4 rounded-lg">Cancel</button>
                <button onClick={onClose} className="bg-green-500 text-white font-bold py-2 px-4 rounded-lg">Submit for Review</button>
            </div>
        </div>
    </div>
);

const Clubs: React.FC = () => {
    const [activeCategory, setActiveCategory] = React.useState('All');
    const [isRegisterModalOpen, setIsRegisterModalOpen] = useState(false);

    return (
        <div className="space-y-8">
            {isRegisterModalOpen && <RegisterClubModal onClose={() => setIsRegisterModalOpen(false)} />}
            <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm transition-colors duration-300">
                <div className="flex flex-col md:flex-row justify-between md:items-center gap-4">
                    <div>
                        <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100">Clubs & Societies</h2>
                        <p className="text-slate-600 dark:text-slate-300 mt-1">Discover student organizations and communities.</p>
                    </div>
                    <button 
                        onClick={() => setIsRegisterModalOpen(true)}
                        className="bg-green-500 text-white font-bold py-2.5 px-6 rounded-lg hover:bg-green-600 transition-colors flex items-center justify-center gap-2 shrink-0">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                            <path d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" />
                        </svg>
                        <span>Register a Club</span>
                    </button>
                </div>
                <div className="mt-6 flex flex-col md:flex-row gap-4">
                    <div className="relative flex-grow">
                        <input type="text" placeholder="Search for clubs..." className="w-full p-3 pl-10 bg-slate-100 dark:bg-slate-700/50 rounded-lg border border-slate-200 dark:border-slate-600 focus:ring-0 focus:border-blue-500" />
                        <SearchIcon className="absolute w-5 h-5 left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    </div>
                    <div className="bg-slate-100 dark:bg-slate-700/50 p-1 rounded-lg flex items-center space-x-1 flex-wrap justify-center">
                        {categories.map(category => (
                            <button
                                key={category}
                                onClick={() => setActiveCategory(category)}
                                className={`px-4 py-1.5 text-sm font-semibold rounded-md transition-colors ${
                                    activeCategory === category
                                    ? 'bg-white dark:bg-slate-800 shadow-sm text-slate-800 dark:text-slate-100'
                                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600'
                                }`}
                            >
                                {category}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {dummyClubs.map(club => <ClubCard key={club.id} club={club} />)}
            </div>
        </div>
    );
};

export default Clubs;
