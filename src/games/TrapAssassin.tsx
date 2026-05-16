import React, { useState } from 'react';
import { GameEngine } from '../components/engine/GameEngine';

export const TrapAssassin: React.FC<{ onExit: () => void }> = ({ onExit }) => {
  const [selectedTrapType, setSelectedTrapType] = useState<string | null>(null);
  const [eliminatedOptions, setEliminatedOptions] = useState<Record<string, { type: string, correct: boolean }>>({});
  const [currentFeedback, setCurrentFeedback] = useState<{message: string, isError: boolean} | null>(null);

  // Mock Data for MVP
  const question = "Which of the following best captures the primary flaw in the author's argument regarding cognitive fatigue?";
  const options = [
    {
      id: 'A',
      text: "It asserts that cognitive fatigue always leads to complete decision paralysis.",
      trapType: 'Extreme Word Trap',
      explanation: 'The passage never says "always". This is an Extreme Word Trap.',
      isCorrect: false,
    },
    {
      id: 'B',
      text: "It fails to account for how physical exhaustion might influence mental stamina.",
      trapType: 'Broad Scope',
      explanation: 'The passage does not discuss physical exhaustion. This is a Broad Scope Trap.',
      isCorrect: false,
    },
    {
      id: 'C',
      text: "It wrongly assumes that the symptoms of cognitive fatigue are identical across all age groups.",
      trapType: 'Out-of-Scope',
      explanation: 'Age demographics are never mentioned. This is Out-of-Scope.',
      isCorrect: false,
    },
    {
      id: 'D',
      text: "It draws a causal link between brief attention spans and permanent memory degradation without sufficient evidence.",
      trapType: null,
      explanation: 'This correctly identifies the logical leap made in the third paragraph.',
      isCorrect: true,
    }
  ];

  const trapTypes = ['Extreme Word Trap', 'Broad Scope', 'Out-of-Scope', 'Logical distortion'];

  return (
    <GameEngine
      gameId="trap-assassin"
      title="Trap Assassin"
      description="Identify and eliminate the 3 trap options before you can select the correct answer. Misclassifying a trap reduces your XP and adds an Error Tag."
      timeLimit={90}
      onExit={onExit}
    >
      {({ addError, finishGame }) => {

        const handleOptionClick = (optionId: string, isCorrect: boolean, expectedTrapType: string | null, explanation: string) => {
          if (eliminatedOptions[optionId]?.correct) return; // Already eliminated correctly

          if (isCorrect) {
            // Check if all traps are eliminated
            const trapsEliminated = Object.values(eliminatedOptions).filter(e => e.correct).length;
            if (trapsEliminated === 3) {
              setCurrentFeedback({ message: "Excellent! You identified all traps and found the correct answer.", isError: false });
              setTimeout(() => {
                finishGame(100); // 100 base XP
              }, 1500);
            } else {
              setCurrentFeedback({ message: "You must classify all traps before selecting the correct answer!", isError: true });
              addError('Trap Misclassification');
            }
            return;
          }

          // It's a trap option
          if (!selectedTrapType) {
            setCurrentFeedback({ message: "Select a trap classification from the bottom first, then click an option to eliminate it.", isError: true });
            return;
          }

          if (selectedTrapType === expectedTrapType) {
            setEliminatedOptions(prev => ({ ...prev, [optionId]: { type: selectedTrapType, correct: true } }));
            setCurrentFeedback({ message: `Correct elimination! ${explanation}`, isError: false });
            setSelectedTrapType(null);
          } else {
            setCurrentFeedback({ message: `Incorrect classification. Try again. Hint: ${explanation}`, isError: true });
            setEliminatedOptions(prev => ({ ...prev, [optionId]: { type: selectedTrapType, correct: false } }));
            addError('Trap Misclassification');
          }
        };

        return (
          <div className="flex flex-col h-full space-y-6">
            <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
              <h4 className="font-bold text-gray-800 mb-2">Question:</h4>
              <p className="text-gray-700 text-lg">{question}</p>
            </div>

            <div className="flex-1 space-y-3">
              {options.map((opt) => {
                const isEliminated = eliminatedOptions[opt.id]?.correct;
                const isFailedElimination = eliminatedOptions[opt.id]?.correct === false;

                let btnClass = "w-full text-left p-4 rounded-lg border-2 transition-all ";
                if (isEliminated) {
                  btnClass += "bg-green-50 border-green-400 opacity-60";
                } else if (isFailedElimination) {
                  btnClass += "bg-red-50 border-red-400 animate-shake";
                } else {
                  btnClass += "bg-white border-gray-200 hover:border-indigo-400 hover:shadow-md cursor-pointer";
                }

                return (
                  <button
                    key={opt.id}
                    onClick={() => handleOptionClick(opt.id, opt.isCorrect, opt.trapType, opt.explanation)}
                    disabled={isEliminated}
                    className={btnClass}
                  >
                    <div className="flex items-start">
                      <span className="font-bold mr-3 text-indigo-600">{opt.id}.</span>
                      <span className={isEliminated ? "line-through text-gray-500" : "text-gray-800"}>
                        {opt.text}
                      </span>
                    </div>
                    {isEliminated && opt.trapType && (
                      <div className="mt-2 text-sm font-bold text-green-700 ml-7">
                        ✓ Eliminated: {opt.trapType}
                      </div>
                    )}
                  </button>
                );
              })}
            </div>

            {currentFeedback && (
              <div className={`p-4 rounded-lg font-medium ${currentFeedback.isError ? 'bg-red-100 text-red-800' : 'bg-green-100 text-green-800'}`}>
                {currentFeedback.message}
              </div>
            )}

            <div className="bg-gray-100 p-4 rounded-lg">
              <h4 className="text-sm font-bold text-gray-500 uppercase mb-3">Active Weapon (Trap Classification)</h4>
              <div className="flex flex-wrap gap-2">
                {trapTypes.map(type => (
                  <button
                    key={type}
                    onClick={() => setSelectedTrapType(type)}
                    className={`px-4 py-2 rounded-full text-sm font-bold transition-colors ${
                      selectedTrapType === type
                        ? 'bg-indigo-600 text-white shadow-md scale-105'
                        : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>
          </div>
        );
      }}
    </GameEngine>
  );
};
