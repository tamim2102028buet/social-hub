import React, { useState } from 'react';
import { GamingIcon, ChartBarIcon } from '../icons/Icons';
import { TrophyIcon } from '../icons/Icons2';

import GameSelectionMenu from './GameSelectionMenu';
import MathCompetition from './MathCompetition';
import Sudoku from './Sudoku';
import Leaderboard from './Leaderboard';
import Achievements from './Achievements';

type GameTab = 'play' | 'leaderboard' | 'achievements';
type ActiveGame = 'menu' | 'math' | 'sudoku';

const Gaming: React.FC = () => {
    const [activeTab, setActiveTab] = useState<GameTab>('play');
    const [activeGame, setActiveGame] = useState<ActiveGame>('menu');
    const isGameActive = activeGame !== 'menu';
    
    const tabs: { id: GameTab; name: string; icon: React.ReactNode; }[] = [
        { id: 'play', name: 'Play', icon: <GamingIcon className="w-5 h-5" /> },
        { id: 'leaderboard', name: 'Leaderboard', icon: <ChartBarIcon className="w-5 h-5" /> },
        { id: 'achievements', name: 'Achievements', icon: <TrophyIcon className="w-5 h-5" /> },
    ];
    
    const renderActiveGame = () => {
        switch (activeGame) {
            case 'math': 
                return <MathCompetition onGoBack={() => setActiveGame('menu')} />;
            case 'sudoku': 
                return <Sudoku onGoBack={() => setActiveGame('menu')} />;
            case 'menu': 
            default: 
                return <GameSelectionMenu onSelectGame={setActiveGame} />;
        }
    };
    
    return (
        <div className="bg-white dark:bg-slate-800 p-4 rounded-2xl shadow-sm transition-colors duration-300">
            <header className="flex flex-col sm:flex-row justify-between sm:items-center mb-6 border-b border-slate-200 dark:border-slate-700 pb-4">
                <div>
                    <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100">Gaming Hub</h2>
                    <p className="text-slate-500 dark:text-slate-400 mt-1">Compete, climb the ranks, and earn achievements.</p>
                </div>
                <div className="mt-4 sm:mt-0 flex items-center space-x-1 bg-slate-100 dark:bg-slate-900/50 p-1 rounded-lg self-start">
                   {tabs.map(tab => (
                       <button 
                            key={tab.id} 
                            onClick={() => setActiveTab(tab.id)} 
                            disabled={isGameActive}
                            className={`flex items-center justify-center gap-2 px-4 py-2 text-sm font-semibold rounded-lg transition-colors w-full sm:w-auto disabled:opacity-60 disabled:cursor-not-allowed ${
                                activeTab === tab.id 
                                ? 'bg-white dark:bg-slate-700 text-blue-600 dark:text-blue-400 shadow-sm' 
                                : 'text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700/50'
                            }`}
                        >
                           {tab.icon}<span>{tab.name}</span>
                       </button>
                   ))}
                </div>
            </header>
            <main>
                {activeTab === 'play' && renderActiveGame()}
                {activeTab === 'leaderboard' && <Leaderboard />}
                {activeTab === 'achievements' && <Achievements />}
            </main>
        </div>
    );
};

export default Gaming;