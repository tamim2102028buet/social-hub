
import React, { useState } from 'react';
import { ArrowLeftIcon } from '../icons/Icons';

const puzzles = {
    easy: {
      puzzle: "53..7....6..195....98....6.8...6...34..8.3..17...2...6.6....28....419..5....8..79",
      solution: "534678912672195348198342567859761423426853791713924856961537284287419635345286179",
    },
    medium: {
      puzzle: "..9748...7.........2.1.9...6.......2.8.......1...5.2.3.........9...42.31..",
      solution: "519748632783652419246139875351926784468571329972843156825417963697385241134269578",
    },
    hard: {
      puzzle: ".2..8.1.5...3...6..6..7...8..5..4.7..3.1.2...9...4..7.1....5.2.8..9..2...3...",
      solution: "423689175798315264561724389815946732376152849249873615637218954184597326952431786",
    },
};
  
type SudokuDifficulty = keyof typeof puzzles;

interface SudokuProps {
  onGoBack: () => void;
}

const Sudoku: React.FC<SudokuProps> = ({ onGoBack }) => {
    const [difficulty, setDifficulty] = useState<SudokuDifficulty | null>(null);
    const [initialBoard, setInitialBoard] = useState<number[][]>([]);
    const [board, setBoard] = useState<number[][]>([]);
    const [selectedCell, setSelectedCell] = useState<{ row: number; col: number } | null>(null);
    const [isWon, setIsWon] = useState(false);
    const [isChecking, setIsChecking] = useState(false);
    const [message, setMessage] = useState('');
  
    const startGame = (diff: SudokuDifficulty) => {
      setDifficulty(diff);
      const puzzleString = puzzles[diff].puzzle;
      const newBoard = Array.from({ length: 9 }, (_, r) =>
        Array.from({ length: 9 }, (_, c) => {
          const char = puzzleString[r * 9 + c];
          return char === '.' ? 0 : parseInt(char);
        })
      );
      setInitialBoard(newBoard);
      setBoard(JSON.parse(JSON.stringify(newBoard)));
      setIsWon(false);
      setMessage('');
      setSelectedCell(null);
    };
  
    const handleCellClick = (row: number, col: number) => {
      if (initialBoard[row][col] === 0) {
        setSelectedCell({ row, col });
      }
    };
  
    const handleNumberInput = (num: number) => {
      if (!selectedCell) return;
      const newBoard = JSON.parse(JSON.stringify(board));
      newBoard[selectedCell.row][selectedCell.col] = num;
      setBoard(newBoard);
    };
  
    const handleErase = () => {
        if (!selectedCell) return;
        const newBoard = JSON.parse(JSON.stringify(board));
        newBoard[selectedCell.row][selectedCell.col] = 0;
        setBoard(newBoard);
    }

    const handleCheck = () => {
        if (!difficulty) return;
        setIsChecking(true);
        const solutionString = puzzles[difficulty].solution;
        const isCorrect = board.every((row, r) => row.every((cell, c) => cell.toString() === solutionString[r * 9 + c]));

        setTimeout(() => {
            if (isCorrect) {
                setIsWon(true);
                setMessage('Congratulations! You solved the puzzle!');
            } else {
                setMessage('Not quite right. Keep trying!');
            }
            setIsChecking(false);
        }, 500);
    };
  
    const handleReset = () => {
        setBoard(JSON.parse(JSON.stringify(initialBoard)));
        setSelectedCell(null);
        setIsWon(false);
        setMessage('');
    }

    if (!difficulty) {
        return (
            <div className="relative text-center py-8">
                <button onClick={onGoBack} className="absolute top-0 left-0 flex items-center gap-2 text-sm font-semibold text-slate-500 dark:text-slate-400 hover:text-blue-500 dark:hover:text-blue-400"><ArrowLeftIcon className="w-5 h-5"/> Back to Games</button>
                <h2 className="text-3xl font-bold mb-4">Sudoku</h2>
                <p className="text-slate-500 dark:text-slate-400 mb-8">Select a difficulty to begin.</p>
                <div className="flex flex-col sm:flex-row justify-center gap-4">
                    <button onClick={() => startGame('easy')} className="bg-green-500 text-white font-bold py-3 px-8 rounded-lg hover:bg-green-600">Easy</button>
                    <button onClick={() => startGame('medium')} className="bg-yellow-500 text-white font-bold py-3 px-8 rounded-lg hover:bg-yellow-600">Medium</button>
                    <button onClick={() => startGame('hard')} className="bg-red-500 text-white font-bold py-3 px-8 rounded-lg hover:bg-red-600">Hard</button>
                </div>
            </div>
        )
    }

    return (
        <div className="py-8 flex flex-col items-center relative">
            <button onClick={() => setDifficulty(null)} className="absolute top-0 left-0 flex items-center gap-2 text-sm font-semibold text-slate-500 dark:text-slate-400 hover:text-blue-500 dark:hover:text-blue-400"><ArrowLeftIcon className="w-5 h-5"/> Change Difficulty</button>
            <h2 className="text-2xl font-bold mb-4">{difficulty.charAt(0).toUpperCase() + difficulty.slice(1)} Sudoku</h2>
            
            <div className="grid grid-cols-9 w-full max-w-md aspect-square border-2 border-slate-700 dark:border-slate-400 rounded-lg">
                {board.map((row, rIndex) => (
                    row.map((cell, cIndex) => {
                        const isInitial = initialBoard[rIndex][cIndex] !== 0;
                        const isSelected = selectedCell?.row === rIndex && selectedCell?.col === cIndex;
                        const isHighlighted = selectedCell && (selectedCell.row === rIndex || selectedCell.col === cIndex || (Math.floor(selectedCell.row / 3) === Math.floor(rIndex / 3) && Math.floor(selectedCell.col / 3) === Math.floor(cIndex / 3)));
                        const borderRight = (cIndex + 1) % 3 === 0 && cIndex < 8 ? 'border-r-2 border-slate-700 dark:border-slate-400' : 'border-r border-slate-300 dark:border-slate-600';
                        const borderBottom = (rIndex + 1) % 3 === 0 && rIndex < 8 ? 'border-b-2 border-slate-700 dark:border-slate-400' : 'border-b border-slate-300 dark:border-slate-600';

                        return (
                            <button
                                key={`${rIndex}-${cIndex}`}
                                onClick={() => handleCellClick(rIndex, cIndex)}
                                className={`flex items-center justify-center text-2xl font-mono w-full h-full ${borderRight} ${borderBottom} transition-colors
                                    ${isInitial ? 'font-bold text-slate-800 dark:text-slate-200 cursor-default' : 'text-blue-600 dark:text-blue-400 cursor-pointer'}
                                    ${isSelected ? 'bg-blue-200 dark:bg-blue-900/50' : isHighlighted ? 'bg-slate-100 dark:bg-slate-700/50' : ''}
                                `}
                            >
                                {cell !== 0 ? cell : ''}
                            </button>
                        )
                    })
                ))}
            </div>

            <div className="mt-6 flex flex-wrap justify-center gap-2">
                {Array.from({ length: 9 }, (_, i) => i + 1).map(num => (
                    <button key={num} onClick={() => handleNumberInput(num)} className="w-12 h-12 text-2xl font-semibold bg-slate-100 dark:bg-slate-700 rounded-lg hover:bg-blue-100 dark:hover:bg-blue-900/50">
                        {num}
                    </button>
                ))}
                <button onClick={handleErase} className="w-12 h-12 text-2xl font-semibold bg-slate-100 dark:bg-slate-700 rounded-lg hover:bg-red-100 dark:hover:bg-red-900/50">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M12 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2M3 12l6.414 6.414a2 2 0 002.828 0L21 9.828a2 2 0 000-2.828l-6.414-6.414a2 2 0 00-2.828 0L3 12z" /></svg>
                </button>
            </div>
            
            <div className="mt-6 flex gap-4">
                <button onClick={handleReset} className="font-bold py-3 px-6 rounded-lg bg-slate-200 dark:bg-slate-600 hover:bg-slate-300 dark:hover:bg-slate-500">Reset</button>
                <button onClick={handleCheck} disabled={isChecking || isWon} className="font-bold py-3 px-6 rounded-lg bg-blue-500 text-white hover:bg-blue-600 disabled:bg-slate-400">
                    {isChecking ? 'Checking...' : 'Check Puzzle'}
                </button>
            </div>
            
            {(message || isWon) && (
                <div className={`mt-4 text-center font-semibold p-3 rounded-lg ${isWon ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
                    {message}
                    {isWon && <button onClick={() => setDifficulty(null)} className="ml-4 font-bold underline">Play Again</button>}
                </div>
            )}
        </div>
    );
};

export default Sudoku;
