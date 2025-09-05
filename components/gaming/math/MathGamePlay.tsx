
import React from 'react';
import { GameStyle, Difficulty, Question } from '../MathCompetition';

interface MathGamePlayProps {
    gameStyle: GameStyle;
    difficulty: Difficulty;
    playerScore: number;
    opponentScore: number;
    playerStreak: number;
    opponentStreak: number;
    timeLeft: number;
    currentQuestion: Question;
    onOptionClick: (selectedAnswer: number) => void;
    onQuitGame: () => void;
    constants: {
        WINNING_SCORE: number;
        WINNING_GAP: number;
        TIME_ATTACK_DURATION: number;
        WINNING_STREAK: number;
    }
}

const MathGamePlay: React.FC<MathGamePlayProps> = ({
    gameStyle,
    difficulty,
    playerScore,
    opponentScore,
    playerStreak,
    opponentStreak,
    timeLeft,
    currentQuestion,
    onOptionClick,
    onQuitGame,
    constants
}) => {
    const { WINNING_SCORE, WINNING_GAP, TIME_ATTACK_DURATION, WINNING_STREAK } = constants;
    const difference = playerScore - opponentScore;
    const clampedDiff = Math.max(-WINNING_GAP, Math.min(WINNING_GAP, difference));
    const playerWidthPercent = (clampedDiff + WINNING_GAP) / (WINNING_GAP * 2) * 100;

    return (
        <div>
            {gameStyle === 'time' && (
                <div className="text-center mb-4">
                    <p className="font-bold text-sm text-slate-500 dark:text-slate-400">Time Remaining</p>
                    <p className="text-5xl font-mono font-bold text-yellow-500">{timeLeft}</p>
                </div>
            )}
            <div className="flex justify-between items-center mb-4 px-2">
                <div>
                    <p className="font-bold text-lg">You</p>
                    <p className="text-3xl font-bold text-blue-500">{playerScore}</p>
                    {gameStyle === 'streak' && <p className="text-sm text-slate-500 dark:text-slate-400">Streak: {playerStreak}</p>}
                </div>
                <div className="text-center">
                    <p className="font-bold text-sm text-slate-500 dark:text-slate-400">
                        {gameStyle === 'race' && `First to ${WINNING_SCORE}`}
                        {gameStyle === 'gap' && `Lead by ${WINNING_GAP}`}
                        {gameStyle === 'streak' && `First to ${WINNING_STREAK} streak`}
                        {gameStyle === 'time' && `Most points in ${TIME_ATTACK_DURATION}s`}
                    </p>
                    <p className={`font-semibold text-xs mt-1 px-2 py-0.5 rounded-full inline-block ${difficulty === 'hard' ? 'bg-red-100 text-red-700 dark:bg-red-900/50 dark:text-red-300' : 'bg-green-100 text-green-700 dark:bg-green-900/50 dark:text-green-300'}`}>
                        {difficulty.toUpperCase()}
                    </p>
                </div>
                <div className="text-right">
                    <p className="font-bold text-lg">Opponent</p>
                    <p className="text-3xl font-bold text-red-500">{opponentScore}</p>
                    {gameStyle === 'streak' && <p className="text-sm text-slate-500 dark:text-slate-400">Streak: {opponentStreak}</p>}
                </div>
            </div>

            {gameStyle === 'race' && (
                <div className="flex w-full gap-1 h-4 mb-8">
                    {Array.from({ length: 10 }).map((_, i) => ( <div key={`player-${i}`} className={`flex-1 rounded-sm transition-colors ${ i < playerScore ? 'bg-blue-500' : 'bg-blue-500/20' }`} /> ))}
                    {Array.from({ length: 10 }).map((_, i) => ( <div key={`opp-${i}`} className={`flex-1 rounded-sm transition-colors ${ i >= (10 - opponentScore) ? 'bg-red-500' : 'bg-red-500/20' }`} /> ))}
                </div>
            )}
            {gameStyle === 'gap' && (
                <div className="flex w-full h-4 rounded-full overflow-hidden bg-slate-200 dark:bg-slate-600 mb-8" title={`Score difference: ${difference}`}>
                    <div className="bg-blue-500 transition-all" style={{ width: `${playerWidthPercent}%` }}></div>
                    <div className="bg-red-500 transition-all" style={{ width: `${100 - playerWidthPercent}%` }}></div>
                </div>
            )}
            {gameStyle === 'streak' && (
                <div className="space-y-2 mb-8">
                    <div className="w-full bg-slate-200 dark:bg-slate-600 rounded-full h-2.5"><div className="bg-blue-500 h-2.5 rounded-full transition-all" style={{width: `${Math.min(100, (playerStreak / WINNING_STREAK) * 100)}%`}}></div></div>
                    <div className="w-full bg-slate-200 dark:bg-slate-600 rounded-full h-2.5"><div className="bg-red-500 h-2.5 rounded-full transition-all" style={{width: `${Math.min(100, (opponentStreak / WINNING_STREAK) * 100)}%`}}></div></div>
                </div>
            )}
            
            <div className="text-center p-8 bg-slate-100 dark:bg-slate-700/50 rounded-xl">
                <p className="text-4xl font-mono font-bold tracking-wider text-slate-800 dark:text-slate-100 mb-8">{currentQuestion.text}</p>
                <div className="grid grid-cols-2 gap-4">
                    {currentQuestion.options.map((option, index) => 
                        <button key={index} onClick={() => onOptionClick(option)} className="text-2xl font-bold p-4 bg-white dark:bg-slate-700 rounded-lg border-2 border-slate-300 dark:border-slate-600 hover:bg-blue-100 dark:hover:bg-blue-900/50 hover:border-blue-500 transition-colors">
                            {option}
                        </button>
                    )}
                </div>
            </div>
            <div className="mt-4 text-center">
                <button onClick={onQuitGame} className="text-sm text-slate-500 hover:text-red-500 font-semibold p-2 rounded-lg">Quit Game</button>
            </div>
        </div>
    );
};

export default MathGamePlay;
