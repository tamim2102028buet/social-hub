
import React, { useState, useEffect, useRef } from 'react';
import MathMainMenu from './math/MathMainMenu';
import FindingMatch from './math/FindingMatch';
import MathGamePlay from './math/MathGamePlay';
import MathFinishScreen from './math/MathFinishScreen';

// --- Type Definitions ---
export type GameState = 'idle' | 'finding' | 'playing' | 'finished';
export type GameStyle = 'race' | 'gap' | 'time' | 'streak';
export type Difficulty = 'easy' | 'hard';

export interface Question {
  text: string;
  answer: number;
  options: number[];
}

// --- Utility Functions ---
const shuffleArray = (array: any[]) => {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
};

interface MathCompetitionProps {
  onGoBack: () => void;
}

const MathCompetition: React.FC<MathCompetitionProps> = ({ onGoBack }) => {
    // --- State and Refs ---
    const [gameState, setGameState] = useState<GameState>('idle');
    const [gameStyle, setGameStyle] = useState<GameStyle | null>(null);
    const [difficulty, setDifficulty] = useState<Difficulty | null>(null);
    const [playerScore, setPlayerScore] = useState(0);
    const [opponentScore, setOpponentScore] = useState(0);
    const [currentQuestion, setCurrentQuestion] = useState<Question | null>(null);
    const [gameResult, setGameResult] = useState<'win' | 'loss' | 'draw' | null>(null);
    const [timeLeft, setTimeLeft] = useState(90);
    const [playerStreak, setPlayerStreak] = useState(0);
    const [opponentStreak, setOpponentStreak] = useState(0);
    const [finishReason, setFinishReason] = useState<string | null>(null);
    const [showQuitConfirm, setShowQuitConfirm] = useState(false);

    const opponentTimeoutRef = useRef<any>(null);
    const timerRef = useRef<any>(null);

    // --- Constants ---
    const WINNING_SCORE = 10;
    const WINNING_GAP = 5;
    const TIME_ATTACK_DURATION = 90;
    const WINNING_STREAK = 7;

    // --- Game Logic ---
    const generateQuestion = (diff: Difficulty): Question => {
      let question: Omit<Question, 'options'>;
      if (diff === 'easy') {
        const operators = ['+', '-', '*'];
        const op = operators[Math.floor(Math.random() * operators.length)];
        let n1 = Math.floor(Math.random() * 10) + 1, n2 = Math.floor(Math.random() * 10) + 1, ans;
        if (op === '-' && n1 < n2) [n1, n2] = [n2, n1];
        if (op === '*') { n1 = Math.floor(Math.random() * 8) + 2; n2 = Math.floor(Math.random() * 8) + 2; }
        ans = eval(`${n1} ${op} ${n2}`);
        question = { text: `${n1} ${op} ${n2} = ?`, answer: ans };
      } else {
        const a = Math.floor(Math.random() * 4) + 2, x = Math.floor(Math.random() * 10) + 1;
        const b = Math.floor(Math.random() * 21) - 10, c = a * x + b;
        question = { text: `${a}x ${b < 0 ? '-' : '+'} ${Math.abs(b)} = ${c}`, answer: x };
      }
      const options = new Set<number>([question.answer]);
      while (options.size < 4) {
        const distractor = question.answer + Math.floor(Math.random() * 10) - 5;
        if (distractor !== question.answer && (diff === 'hard' || distractor >= 0)) options.add(distractor);
      }
      return { ...question, options: shuffleArray(Array.from(options)) };
    };

    const checkWinCondition = (pScore: number, oScore: number, pStreak: number, oStreak: number): 'win' | 'loss' | null => {
        switch (gameStyle) {
            case 'race': if (pScore >= WINNING_SCORE) return 'win'; if (oScore >= WINNING_SCORE) return 'loss'; break;
            case 'gap': if (pScore - oScore >= WINNING_GAP) return 'win'; if (oScore - pScore >= WINNING_GAP) return 'loss'; break;
            case 'streak': if (pStreak >= WINNING_STREAK) return 'win'; if (oStreak >= WINNING_STREAK) return 'loss'; break;
        }
        return null;
    };

    const resetGame = (fullReset = true) => {
        setPlayerScore(0); setOpponentScore(0); setGameResult(null); setFinishReason(null);
        if(fullReset) { setGameStyle(null); setDifficulty(null); }
        if (opponentTimeoutRef.current) clearTimeout(opponentTimeoutRef.current);
        if (timerRef.current) clearTimeout(timerRef.current);
        setTimeLeft(TIME_ATTACK_DURATION); setPlayerStreak(0); setOpponentStreak(0);
    };

    const handleNextQuestion = () => setCurrentQuestion(generateQuestion(difficulty!));

    const handleOpponentAnswer = () => {
        if (gameState !== 'playing') return;
        const isCorrect = Math.random() > 0.15;
        let oScore = opponentScore, oStreak = opponentStreak;
        if (!isCorrect) { if (gameStyle === 'streak') oStreak = 0; }
        else { if (['race', 'gap', 'time'].includes(gameStyle!)) oScore++; if (gameStyle === 'streak') oStreak++; }
        setOpponentScore(oScore); setOpponentStreak(oStreak);
        const result = checkWinCondition(playerScore, oScore, playerStreak, oStreak);
        if (result) { setGameState('finished'); setGameResult(result); } else { handleNextQuestion(); }
    }
    
    const handleOptionClick = (selectedAnswer: number) => {
        if (!currentQuestion || gameState !== 'playing') return;
        if (opponentTimeoutRef.current) clearTimeout(opponentTimeoutRef.current);
        const isCorrect = selectedAnswer === currentQuestion.answer;
        let pScore = playerScore, oScore = opponentScore, pStreak = playerStreak;
        if (!isCorrect) { if (gameStyle === 'streak') pStreak = 0; if (['race', 'gap'].includes(gameStyle!)) { pScore = Math.max(0, pScore - 1); oScore++; } }
        else { if (['race', 'gap', 'time'].includes(gameStyle!)) pScore++; if (gameStyle === 'streak') pStreak++; }
        setPlayerScore(pScore); setOpponentScore(oScore); setPlayerStreak(pStreak);
        const result = checkWinCondition(pScore, oScore, pStreak, opponentStreak);
        if (result) { setGameState('finished'); setGameResult(result); } else { handleNextQuestion(); }
    }

    const handleFindMatch = (style: GameStyle, diff: Difficulty) => {
        resetGame(false); setGameState('finding');
        setGameStyle(style); setDifficulty(diff);
        setTimeout(() => {
            setGameState('playing');
            setCurrentQuestion(generateQuestion(diff));
        }, 1500);
    };

    const handleGoBackToMenu = () => {
        setGameState('idle');
        resetGame(true);
    };

    const handleQuitGame = () => setShowQuitConfirm(true);
    const confirmAndQuitGame = () => {
        if (opponentTimeoutRef.current) clearTimeout(opponentTimeoutRef.current);
        if (timerRef.current) clearTimeout(timerRef.current);
        setFinishReason("You quit the game."); setGameState('finished');
        setGameResult('loss'); setShowQuitConfirm(false);
    };

    // --- Effects ---
    useEffect(() => {
        if (gameState === 'playing' && currentQuestion) {
            if (opponentTimeoutRef.current) clearTimeout(opponentTimeoutRef.current);
            opponentTimeoutRef.current = setTimeout(() => handleOpponentAnswer(), Math.random() * 3000 + 1500);
        }
        return () => { if (opponentTimeoutRef.current) clearTimeout(opponentTimeoutRef.current); };
    }, [currentQuestion, gameState]);
    
    useEffect(() => {
        if (gameState === 'playing' && gameStyle === 'time') {
            if (timeLeft > 0) timerRef.current = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
            else {
                setGameState('finished'); setFinishReason("Time is up!");
                if (playerScore > opponentScore) setGameResult('win');
                else if (opponentScore > playerScore) setGameResult('loss');
                else setGameResult('draw');
            }
        }
        return () => { if (timerRef.current) clearTimeout(timerRef.current); };
    }, [gameState, gameStyle, timeLeft]);
    
    return (
        <div className="relative">
             {gameState === 'idle' && (
                 <MathMainMenu 
                    onGoBack={onGoBack}
                    onFindMatch={handleFindMatch}
                 />
             )}
             {gameState === 'finding' && <FindingMatch />}
             {gameState === 'playing' && currentQuestion && (
                 <MathGamePlay
                    gameStyle={gameStyle!}
                    difficulty={difficulty!}
                    playerScore={playerScore}
                    opponentScore={opponentScore}
                    playerStreak={playerStreak}
                    opponentStreak={opponentStreak}
                    timeLeft={timeLeft}
                    currentQuestion={currentQuestion}
                    onOptionClick={handleOptionClick}
                    onQuitGame={handleQuitGame}
                    constants={{ WINNING_SCORE, WINNING_GAP, TIME_ATTACK_DURATION, WINNING_STREAK }}
                 />
             )}
             {gameState === 'finished' && (
                 <MathFinishScreen
                    gameResult={gameResult}
                    finishReason={finishReason}
                    gameStyle={gameStyle!}
                    playerScore={playerScore}
                    opponentScore={opponentScore}
                    playerStreak={playerStreak}
                    opponentStreak={opponentStreak}
                    onPlayAgain={() => handleFindMatch(gameStyle!, difficulty!)}
                    onGoBackToMenu={handleGoBackToMenu}
                 />
             )}
             {showQuitConfirm && (
                <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
                    <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl p-8 max-w-sm w-full text-center">
                        <h3 className="text-2xl font-bold"> Quit Game? </h3>
                        <p className="mt-4 text-slate-600 dark:text-slate-300"> Are you sure you want to quit? This will count as a loss. </p>
                        <div className="mt-8 flex justify-center gap-4">
                            <button onClick={() => setShowQuitConfirm(false)} className="bg-slate-200 dark:bg-slate-600 font-bold py-3 px-6 rounded-lg"> Cancel </button>
                            <button onClick={confirmAndQuitGame} className="bg-red-500 text-white font-bold py-3 px-6 rounded-lg"> Yes, Quit </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
};

export default MathCompetition;
