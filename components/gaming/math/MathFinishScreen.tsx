
import React from 'react';
import { GameStyle } from '../MathCompetition';

interface MathFinishScreenProps {
    gameResult: 'win' | 'loss' | 'draw' | null;
    finishReason: string | null;
    gameStyle: GameStyle;
    playerScore: number;
    opponentScore: number;
    playerStreak: number;
    opponentStreak: number;
    onPlayAgain: () => void;
    onGoBackToMenu: () => void;
}

const MathFinishScreen: React.FC<MathFinishScreenProps> = ({
    gameResult,
    finishReason,
    gameStyle,
    playerScore,
    opponentScore,
    playerStreak,
    opponentStreak,
    onPlayAgain,
    onGoBackToMenu
}) => {
    const finalScoreText = `Final ${gameStyle === 'streak' ? 'Streak' : 'Score'}: ${gameStyle === 'streak' ? playerStreak : playerScore} - ${gameStyle === 'streak' ? opponentStreak : opponentScore}`;

    const resultText = gameResult === 'win' ? 'You Win!' : gameResult === 'draw' ? "It's a Draw!" : 'You Lose!';
    const resultColor = gameResult === 'win' ? 'text-green-500' : gameResult === 'draw' ? 'text-yellow-500' : 'text-red-500';

    return (
        <div className="text-center py-16">
            <h3 className={`text-5xl font-extrabold ${resultColor}`}>{resultText}</h3>
            {finishReason && ( <p className="mt-4 text-lg text-slate-700 dark:text-slate-200"> {finishReason} </p> )}
            <p className={`text-slate-500 dark:text-slate-400 ${finishReason ? 'mt-2' : 'mt-4'}`}>{finalScoreText}</p>
            <div className="mt-8 flex flex-col sm:flex-row justify-center gap-4">
                <button onClick={onGoBackToMenu} className="order-2 sm:order-1 bg-slate-200 dark:bg-slate-600 text-slate-700 dark:text-slate-200 font-bold py-3 px-8 rounded-lg">
                    Back to Menu
                </button>
                <button onClick={onPlayAgain} className="order-1 sm:order-2 bg-blue-500 text-white font-bold py-3 px-8 rounded-lg">
                    Play Again
                </button>
            </div>
        </div>
    );
};

export default MathFinishScreen;
