
import React from 'react';
import { GamingIcon } from '../icons/Icons';
import { SudokuIcon } from '../icons/Icons2';

type ActiveGame = 'menu' | 'math' | 'sudoku';

interface GameSelectionMenuProps {
  onSelectGame: (game: ActiveGame) => void;
}

const GameSelectionMenu: React.FC<GameSelectionMenuProps> = ({ onSelectGame }) => {
    const games = [
        { id: 'math' as ActiveGame, title: 'Math Competition', description: 'Race against an opponent to solve math problems the fastest.', icon: <GamingIcon className="w-10 h-10 text-blue-500" /> },
        { id: 'sudoku' as ActiveGame, title: 'Sudoku', description: 'A classic logic puzzle. Fill the grid so every row, column, and box contains 1-9.', icon: <SudokuIcon className="w-10 h-10 text-purple-500" /> },
    ];

    return (
        <div className="py-8">
            <h3 className="text-center text-3xl font-bold text-slate-800 dark:text-slate-100 mb-2">Choose a Game</h3>
            <p className="text-center text-slate-500 dark:text-slate-400 mb-8">Select a game to play.</p>
            <div className="grid md:grid-cols-2 gap-6 max-w-2xl mx-auto">
                {games.map(game => (
                    <div key={game.id} onClick={() => onSelectGame(game.id)} className="bg-slate-50 dark:bg-slate-800 p-6 rounded-2xl text-center cursor-pointer transition-all duration-300 hover:shadow-xl hover:-translate-y-2 border-2 border-transparent hover:border-blue-500">
                        <div className="w-20 h-20 bg-white dark:bg-slate-700 rounded-full mx-auto flex items-center justify-center shadow-inner">
                            {game.icon}
                        </div>
                        <h4 className="text-xl font-bold mt-4 text-slate-800 dark:text-slate-100">{game.title}</h4>
                        <p className="text-slate-500 dark:text-slate-400 mt-2 text-sm">{game.description}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default GameSelectionMenu;
