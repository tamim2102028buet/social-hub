
import React, { useState } from 'react';
import { TrophyIcon } from '../icons/Icons2';

const allTimeLeaderboard = [
    { rank: 1, name: 'Rahim Sheikh', username: '2005011', score: 15230, avatar: 'R', bg: 'bg-indigo-500' },
    { rank: 2, name: 'Salman Hossain', username: '2105033', score: 14880, avatar: 'S', bg: 'bg-pink-500' },
    { rank: 3, name: 'Omar Faruk', username: '2001015', score: 13950, avatar: 'O', bg: 'bg-yellow-500' },
    { rank: 4, name: 'Karim Ahmed', username: '2107088', score: 12100, avatar: 'K', bg: 'bg-teal-500' },
    { rank: 5, name: 'Tamim Iqbal', username: '2102028', score: 11560, avatar: 'T', bg: 'bg-blue-500', isCurrentUser: true },
    { rank: 6, name: 'John Doe', username: '1910055', score: 10820, avatar: 'J', bg: 'bg-green-500' },
    { rank: 7, name: 'Arif Khan', username: '2105034', score: 9750, avatar: 'A', bg: 'bg-red-500' },
];

const weeklyLeaderboard = [
    { rank: 1, name: 'Tamim Iqbal', username: '2102028', score: 3250, avatar: 'T', bg: 'bg-blue-500', isCurrentUser: true },
    { rank: 2, name: 'Omar Faruk', username: '2001015', score: 2980, avatar: 'O', bg: 'bg-yellow-500' },
    { rank: 3, name: 'Karim Ahmed', username: '2107088', score: 2500, avatar: 'K', bg: 'bg-teal-500' },
    { rank: 4, name: 'Rahim Sheikh', username: '2005011', score: 2100, avatar: 'R', bg: 'bg-indigo-500' },
    { rank: 5, name: 'Arif Khan', username: '2105034', score: 1850, avatar: 'A', bg: 'bg-red-500' },
];


const RankIcon: React.FC<{rank: number}> = ({ rank }) => {
    if (rank === 1) return <TrophyIcon className="w-6 h-6 text-yellow-400" />;
    if (rank === 2) return <TrophyIcon className="w-6 h-6 text-slate-400" />;
    if (rank === 3) return <TrophyIcon className="w-6 h-6 text-yellow-600" />;
    return <span className="font-bold text-slate-500 dark:text-slate-400 w-6 text-center">{rank}</span>;
};

const Leaderboard: React.FC = () => {
    const [timeframe, setTimeframe] = useState<'all' | 'weekly'>('all');
    const leaderboardData = timeframe === 'all' ? allTimeLeaderboard : weeklyLeaderboard;

    return (
        <div className="py-8">
            <h3 className="text-center text-3xl font-bold text-slate-800 dark:text-slate-100 mb-2">Leaderboard</h3>
            <p className="text-center text-slate-500 dark:text-slate-400 mb-6">Math Competition High Scores</p>
            
            <div className="flex justify-center mb-6">
                <div className="bg-slate-100 dark:bg-slate-700/50 p-1 rounded-lg flex items-center space-x-1">
                    <button onClick={() => setTimeframe('all')} className={`px-4 py-1.5 text-sm font-semibold rounded-md transition-colors ${timeframe === 'all' ? 'bg-white dark:bg-slate-800 shadow-sm' : 'text-slate-600 dark:text-slate-300'}`}>All Time</button>
                    <button onClick={() => setTimeframe('weekly')} className={`px-4 py-1.5 text-sm font-semibold rounded-md transition-colors ${timeframe === 'weekly' ? 'bg-white dark:bg-slate-800 shadow-sm' : 'text-slate-600 dark:text-slate-300'}`}>This Week</button>
                </div>
            </div>

            <div className="max-w-xl mx-auto space-y-3">
                {leaderboardData.map(user => (
                    <div key={user.rank} className={`flex items-center p-3 rounded-lg transition-colors ${user.isCurrentUser ? 'bg-blue-50 dark:bg-blue-900/30 border-2 border-blue-500' : 'bg-slate-50 dark:bg-slate-700/50'}`}>
                        <div className="flex-shrink-0 w-8"><RankIcon rank={user.rank} /></div>
                        <div className={`w-10 h-10 rounded-full ${user.bg} flex-shrink-0 flex items-center justify-center text-white font-bold mx-4`}>{user.avatar}</div>
                        <div className="flex-grow">
                            <p className="font-semibold text-slate-800 dark:text-slate-100">{user.name}</p>
                            <p className="text-sm text-slate-500 dark:text-slate-400">@{user.username}</p>
                        </div>
                        <div className="font-bold text-lg text-slate-700 dark:text-slate-200">{user.score.toLocaleString()}</div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Leaderboard;
