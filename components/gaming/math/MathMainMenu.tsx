
import React, { useState } from 'react';
import { ArrowLeftIcon } from '../../icons/Icons';
import { GameStyle, Difficulty } from '../MathCompetition';

const GameCard: React.FC<{style: GameStyle, title:string, description:string, color:string, ringColor: string, isSelected: boolean, onClick: () => void}> = ({ style, title, description, color, ringColor, isSelected, onClick }) => (
    <div onClick={onClick} role="button" aria-pressed={isSelected} className={`p-6 rounded-lg border-2 text-left cursor-pointer transition-all ${isSelected ? `${color} ${ringColor}` : 'bg-slate-50 dark:bg-slate-700/50 border-slate-200 dark:border-slate-700 hover:border-slate-400 dark:hover:border-slate-500'}`}>
        <h4 className={`text-lg font-bold ${isSelected ? ringColor.replace('border-', 'text-') : 'text-slate-800 dark:text-slate-100'} mb-2`}>{title}</h4>
        <p className="text-slate-600 dark:text-slate-300 min-h-[40px] text-sm">{description}</p>
    </div>
);

const ChallengeFriendModal: React.FC<{onClose: () => void}> = ({onClose}) => {
    const friends = [
        { id: 1, name: 'Rahim Sheikh', avatar: 'R', bg: 'bg-indigo-500' },
        { id: 3, name: 'John Doe', avatar: 'J', bg: 'bg-green-500' },
    ];
    const [selectedFriend, setSelectedFriend] = useState<number|null>(null);
    const [challengeSent, setChallengeSent] = useState(false);

    if (challengeSent) {
        const friend = friends.find(f => f.id === selectedFriend);
        return (
             <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
                 <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl p-8 max-w-sm w-full text-center">
                    <div className="animate-pulse flex flex-col items-center">
                        <div className={`w-16 h-16 rounded-full ${friend?.bg} flex items-center justify-center text-white font-bold text-2xl mb-4`}>{friend?.avatar}</div>
                        <h3 className="text-xl font-bold">Challenge Sent!</h3>
                        <p className="mt-2 text-slate-600 dark:text-slate-300">Waiting for {friend?.name} to accept...</p>
                    </div>
                    <button onClick={onClose} className="mt-6 bg-slate-200 dark:bg-slate-600 font-bold py-2 px-6 rounded-lg w-full">Cancel</button>
                 </div>
             </div>
        )
    }

    return (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
             <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl p-6 max-w-sm w-full">
                <h3 className="text-xl font-bold mb-4">Challenge a Friend</h3>
                <div className="space-y-2">
                    {friends.map(friend => (
                        <div key={friend.id} onClick={() => setSelectedFriend(friend.id)} className={`flex items-center gap-3 p-2 rounded-lg cursor-pointer border-2 ${selectedFriend === friend.id ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/30' : 'border-transparent hover:bg-slate-100 dark:hover:bg-slate-700/50'}`}>
                            <div className={`w-9 h-9 rounded-full ${friend.bg} flex-shrink-0 flex items-center justify-center text-white font-bold`}>{friend.avatar}</div>
                            <span className="font-semibold">{friend.name}</span>
                        </div>
                    ))}
                </div>
                 <div className="mt-6 flex justify-end gap-3">
                    <button onClick={onClose} className="bg-slate-200 dark:bg-slate-600 font-bold py-2 px-4 rounded-lg">Cancel</button>
                    <button onClick={() => setChallengeSent(true)} disabled={!selectedFriend} className="bg-blue-500 text-white font-bold py-2 px-4 rounded-lg disabled:bg-slate-400">Send Challenge</button>
                </div>
            </div>
        </div>
    )
}

interface MathMainMenuProps {
    onGoBack: () => void;
    onFindMatch: (style: GameStyle, diff: Difficulty) => void;
}

const MathMainMenu: React.FC<MathMainMenuProps> = ({ onGoBack, onFindMatch }) => {
    const [selectedGameStyle, setSelectedGameStyle] = useState<GameStyle | null>(null);
    const [difficulty, setDifficulty] = useState<Difficulty | null>(null);
    const [isChallengeModalOpen, setIsChallengeModalOpen] = useState(false);

    const gameModes = [
        { style: 'race' as GameStyle, title: 'Classic Race', description: `Be the first to score 10 points to win.`, color: 'bg-blue-50 dark:bg-blue-900/30', ringColor: 'border-blue-500' },
        { style: 'gap' as GameStyle, title: 'Score Domination', description: `Win by creating a 5-point gap.`, color: 'bg-red-50 dark:bg-red-900/30', ringColor: 'border-red-500' },
        { style: 'time' as GameStyle, title: 'Time Attack', description: `Score as many points as possible in 90 seconds.`, color: 'bg-yellow-50 dark:bg-yellow-900/30', ringColor: 'border-yellow-500' },
        { style: 'streak' as GameStyle, title: 'Streak Challenge', description: `Be the first to get 7 correct answers in a row.`, color: 'bg-green-50 dark:bg-green-900/30', ringColor: 'border-green-500' }
    ];

    return (
        <div className="relative text-center py-8">
            {isChallengeModalOpen && <ChallengeFriendModal onClose={() => setIsChallengeModalOpen(false)} />}
            <button onClick={onGoBack} className="absolute top-0 left-0 flex items-center gap-2 text-sm font-semibold text-slate-500 dark:text-slate-400 hover:text-blue-500 dark:hover:text-blue-400">
                <ArrowLeftIcon className="w-5 h-5"/> Back to Games
            </button>
            
            <h3 className="text-xl font-bold mb-2">1. Choose Your Challenge</h3>
            <p className="text-slate-500 dark:text-slate-400 mb-8">Select a game mode to start.</p>
            <div className="grid md:grid-cols-2 gap-4 max-w-2xl mx-auto">
               {gameModes.map(mode => ( 
                    <GameCard 
                        key={mode.style} 
                        {...mode} 
                        isSelected={selectedGameStyle === mode.style}
                        onClick={() => setSelectedGameStyle(mode.style)}
                    /> 
                ))}
            </div>

            {selectedGameStyle && (
                <div className="mt-10">
                    <h3 className="text-xl font-bold mb-2">2. Select Difficulty</h3>
                    <p className="text-slate-500 dark:text-slate-400 mb-6 max-w-md mx-auto">Hard mode features algebraic questions.</p>
                    <div className="flex justify-center gap-4">
                        <button onClick={() => setDifficulty('easy')} className={`w-40 font-bold py-3 px-6 rounded-lg border-2 transition-colors ${difficulty === 'easy' ? 'bg-green-500 border-green-500 text-white' : 'border-slate-300 dark:border-slate-600 hover:bg-slate-100 dark:hover:bg-slate-700'}`}>
                            Easy
                        </button>
                        <button onClick={() => setDifficulty('hard')} className={`w-40 font-bold py-3 px-6 rounded-lg border-2 transition-colors ${difficulty === 'hard' ? 'bg-red-500 border-red-500 text-white' : 'border-slate-300 dark:border-slate-600 hover:bg-slate-100 dark:hover:bg-slate-700'}`}>
                            Hard
                        </button>
                    </div>
                </div>
            )}
            
            <div className="mt-10 max-w-xs mx-auto space-y-3">
                <button 
                    onClick={() => selectedGameStyle && difficulty && onFindMatch(selectedGameStyle, difficulty)} 
                    disabled={!selectedGameStyle || !difficulty} 
                    className="w-full bg-blue-500 text-white font-bold py-3 px-8 rounded-lg disabled:bg-slate-400 dark:disabled:bg-slate-600 hover:bg-blue-600"
                >
                    Find Random Opponent
                </button>
                 <button 
                    onClick={() => setIsChallengeModalOpen(true)}
                    disabled={!selectedGameStyle || !difficulty}
                    className="w-full bg-green-500 text-white font-bold py-3 px-8 rounded-lg disabled:bg-slate-400 dark:disabled:bg-slate-600 hover:bg-green-600"
                >
                    Challenge a Friend
                </button>
            </div>
        </div>
    );
};

export default MathMainMenu;
