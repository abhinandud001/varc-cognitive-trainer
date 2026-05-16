import React, { useState, useEffect } from 'react';
import { useGame, type ErrorTag } from '../../context/GameContext';

export interface GameEngineProps {
  gameId: string;
  title: string;
  description: string;
  timeLimit?: number; // Time limit in seconds. If 0 or undefined, counts up.
  children: (props: {
    addError: (tag: ErrorTag) => void;
    finishGame: (xp: number) => void;
    timeRemaining: number;
    timeSpent: number;
  }) => React.ReactNode;
  onExit: () => void;
}

export const GameEngine: React.FC<GameEngineProps> = ({
  gameId,
  title,
  description,
  timeLimit = 60,
  children,
  onExit
}) => {
  const { dispatch } = useGame();

  const [gameState, setGameState] = useState<'READY' | 'PLAYING' | 'COMPLETED'>('READY');
  const [timeSpent, setTimeSpent] = useState(0);
  const [timeRemaining, setTimeRemaining] = useState(timeLimit);
  const [errors, setErrors] = useState<ErrorTag[]>([]);
  const [xpEarned, setXpEarned] = useState(0);

  // Timer logic
  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;
    if (gameState === 'PLAYING') {
      interval = setInterval(() => {
        setTimeSpent((prev) => prev + 1);
        if (timeLimit > 0) {
          setTimeRemaining((prev) => Math.max(0, prev - 1));
        }
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [gameState, timeLimit]);



  const startGame = () => {
    setGameState('PLAYING');
  };

  const addError = (tag: ErrorTag) => {
    setErrors(prev => [...prev, tag]);
  };

  const finishGame = (baseXp: number) => {
    // Apply penalty if time ran out
    const finalXp = timeRemaining === 0 && timeLimit > 0 ? Math.floor(baseXp * 0.5) : baseXp;

    // Check if we need to add a time panic error (done here instead of effect to avoid cascading renders)
    const finalErrors = [...errors];
    if (timeLimit > 0 && timeRemaining === 0 && !errors.includes('Time panic')) {
      finalErrors.push('Time panic');
      setErrors(finalErrors);
    }

    setXpEarned(finalXp);
    setGameState('COMPLETED');

    // Dispatch to global context
    dispatch({
      type: 'ADD_RESULT',
      payload: {
        gameId,
        xpEarned: finalXp,
        timeSpent,
        errorTags: finalErrors,
        completedAt: new Date().toISOString(),
      }
    });
  };

  if (gameState === 'READY') {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] p-8 text-center border rounded-xl bg-white shadow-sm max-w-2xl mx-auto">
        <h2 className="text-3xl font-bold mb-4">{title}</h2>
        <p className="text-gray-600 mb-8">{description}</p>
        <button
          onClick={startGame}
          className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-8 rounded-lg transition-colors"
        >
          START CHALLENGE
        </button>
      </div>
    );
  }

  if (gameState === 'COMPLETED') {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] p-8 text-center border rounded-xl bg-white shadow-sm max-w-2xl mx-auto">
        <h2 className="text-3xl font-bold mb-4">Challenge Complete!</h2>
        <div className="bg-indigo-50 border border-indigo-100 rounded-lg p-6 w-full mb-6">
          <div className="flex justify-around items-center mb-6">
            <div className="text-center">
              <p className="text-sm text-gray-500 uppercase font-semibold">XP Earned</p>
              <p className="text-4xl font-black text-indigo-600">+{xpEarned}</p>
            </div>
            <div className="text-center">
              <p className="text-sm text-gray-500 uppercase font-semibold">Time</p>
              <p className="text-2xl font-bold text-gray-700">{timeSpent}s</p>
            </div>
          </div>

          {errors.length > 0 && (
            <div className="text-left">
              <p className="text-sm text-gray-500 uppercase font-semibold mb-2">Errors Detected</p>
              <div className="flex flex-wrap gap-2">
                {errors.map((error, idx) => (
                  <span key={idx} className="bg-red-100 text-red-700 px-3 py-1 rounded-full text-sm font-medium">
                    {error}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        <button
          onClick={onExit}
          className="bg-gray-800 hover:bg-gray-900 text-white font-bold py-3 px-8 rounded-lg transition-colors w-full"
        >
          RETURN TO DASHBOARD
        </button>
      </div>
    );
  }

  return (
    <div className="w-full max-w-4xl mx-auto flex flex-col">
      <div className="flex justify-between items-center bg-gray-900 text-white p-4 rounded-t-xl">
        <h3 className="font-bold text-lg">{title}</h3>
        <div className={`font-mono text-xl font-bold ${timeLimit > 0 && timeRemaining <= 10 ? 'text-red-400 animate-pulse' : ''}`}>
          {timeLimit > 0 ? (
            <span>{Math.floor(timeRemaining / 60)}:{(timeRemaining % 60).toString().padStart(2, '0')}</span>
          ) : (
            <span>{Math.floor(timeSpent / 60)}:{(timeSpent % 60).toString().padStart(2, '0')}</span>
          )}
        </div>
      </div>

      <div className="bg-white border-x border-b rounded-b-xl p-6 shadow-sm min-h-[400px]">
        {children({ addError, finishGame, timeRemaining, timeSpent })}
      </div>
    </div>
  );
};
