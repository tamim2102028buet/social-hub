
import React from 'react';
import { FireIcon, ArrowLeftIcon } from '../icons/Icons';
import { LightBulbIcon, SudokuIcon, CheckBadgeIcon, TrophyIcon } from '../icons/Icons2';

const Achievements: React.FC = () => {
    const dummyAchievements = [
        { id: 1, title: 'First Victory', description: 'Win your first game in any mode.', icon: <TrophyIcon className="w-8 h-8"/>, progress: 1, goal: 1 },
        { id: 2, title: 'Math Whiz', description: 'Answer 10 questions correctly in a single "Time Attack" game.', icon: <LightBulbIcon className="w-8 h-8"/>, progress: 8, goal: 10 },
        { id: 3, title: 'On Fire!', description: 'Achieve a 5-win streak in "Streak Challenge".', icon: <FireIcon className="w-8 h-8"/>, progress: 5, goal: 5 },
        { id: 4, title: 'The Comeback', description: 'Win a "Score Domination" game after being 3 points behind.', icon: <ArrowLeftIcon className="w-8 h-8 -rotate-45"/>, progress: 0, goal: 1 },
        { id: 5, title: 'Puzzle Beginner', description: 'Complete your first Sudoku puzzle on easy difficulty.', icon: <SudokuIcon className="w-8 h-8"/>, progress: 1, goal: 1 },
        { id: 6, title: 'Logic Master', description: 'Complete a Sudoku puzzle on hard difficulty with no mistakes.', icon: <CheckBadgeIcon className="w-8 h-8"/>, progress: 0, goal: 1 },
    ];
    
    const unlockedCount = dummyAchievements.filter(a => a.progress >= a.goal).length;

    return (
        <div className="py-8">
            <h3 className="text-center text-3xl font-bold text-slate-800 dark:text-slate-100 mb-2">Achievements</h3>
            <p className="text-center text-slate-500 dark:text-slate-400 mb-8">You've unlocked {unlockedCount} of {dummyAchievements.length} achievements.</p>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto">
                {dummyAchievements.map(ach => {
                    const isUnlocked = ach.progress >= ach.goal;
                    const progressPercent = (ach.progress / ach.goal) * 100;
                    return (
                        <div key={ach.id} className={`p-4 rounded-xl flex items-start gap-4 transition-all ${isUnlocked ? 'bg-green-50 dark:bg-green-900/30 border-green-500 border-2' : 'bg-slate-100 dark:bg-slate-700/50'}`}>
                            <div className={`p-3 rounded-full flex-shrink-0 ${isUnlocked ? 'text-green-500 bg-white' : 'text-slate-500 dark:text-slate-400 bg-slate-200 dark:bg-slate-600'}`}>{ach.icon}</div>
                            <div className="flex-grow">
                                <h4 className={`font-bold ${isUnlocked ? 'text-green-800 dark:text-green-200' : 'text-slate-800 dark:text-slate-100'}`}>{ach.title}</h4>
                                <p className={`text-sm mt-1 ${isUnlocked ? 'text-green-700 dark:text-green-300' : 'text-slate-500 dark:text-slate-400'}`}>{ach.description}</p>
                                {!isUnlocked && (
                                    <div className="w-full bg-slate-200 dark:bg-slate-600 rounded-full h-2 mt-2">
                                        <div className="bg-blue-500 h-2 rounded-full" style={{ width: `${progressPercent}%` }}></div>
                                    </div>
                                )}
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default Achievements;
