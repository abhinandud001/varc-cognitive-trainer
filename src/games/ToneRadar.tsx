import React, { useState } from 'react';
import { GameEngine } from '../components/engine/GameEngine';

export const ToneRadar: React.FC<{ onExit: () => void }> = ({ onExit }) => {
  const [selectedTone, setSelectedTone] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<{message: string, isError: boolean} | null>(null);
  const [hasAnswered, setHasAnswered] = useState(false);

  const excerpt = `While the proposed legislation to tax carbon emissions is undoubtedly well-intentioned, draped in the lofty rhetoric of planetary salvation, one must wonder if its architects have ever ventured beyond their metropolitan enclaves. The economic modeling underlying the proposal relies on assumptions so pristine and frictionless that they border on the fantastical, completely ignoring the cascading costs that will inevitably crush the rural agricultural sector.`;

  const tones = [
    { label: 'Analytical', isCorrect: false, explanation: 'An analytical tone would be neutral and focused purely on data. This author uses highly charged language ("lofty rhetoric", "fantastical", "crush").' },
    { label: 'Skeptical', isCorrect: false, explanation: 'Skepticism implies doubt or questioning. The author here has moved past doubt into outright mockery and condemnation.' },
    { label: 'Dismissive', isCorrect: true, explanation: 'Correct. The author outright rejects the proposal, mocking its architects ("metropolitan enclaves") and its foundations ("fantastical").' },
    { label: 'Critical', isCorrect: false, explanation: 'While critical, "Dismissive" is more precise due to the mocking, contemptuous language used toward the architects.' },
    { label: 'Optimistic', isCorrect: false, explanation: 'The author is highly negative about the legislation.' },
    { label: 'Satirical', isCorrect: false, explanation: 'The author is using rhetorical flourish, but not constructing a full satire.' },
  ];

  return (
    <GameEngine
      gameId="tone-radar"
      title="Tone Radar"
      description="Read the short excerpt below and identify the precise tone of the author. Beware of nuanced differences (e.g., Skeptical vs Dismissive)."
      timeLimit={60}
      onExit={onExit}
    >
      {({ addError, finishGame }) => {

        const handleToneSelect = (tone: typeof tones[0]) => {
          if (hasAnswered && tone.isCorrect) return; // Prevent double clicking if already got it right

          setSelectedTone(tone.label);

          if (tone.isCorrect) {
            setFeedback({ message: `Spot on! ${tone.explanation}`, isError: false });
            setHasAnswered(true);
            setTimeout(() => {
              finishGame(80); // 80 Base XP
            }, 2000);
          } else {
            addError('Tone confusion');
            setFeedback({ message: `Incorrect. ${tone.explanation}`, isError: true });
          }
        };

        return (
          <div className="flex flex-col h-full space-y-8">
            <div className="relative p-8 bg-slate-50 border-l-4 border-indigo-500 rounded-r-lg shadow-sm">
              <svg className="absolute top-4 left-4 h-8 w-8 text-indigo-200" fill="currentColor" viewBox="0 0 24 24">
                <path d="M14.017 21v-7.391c0-5.714 4.131-8.46 8.983-9.609l-1.122-3.033c-6.85 1.579-11.878 5.76-11.878 12.632v7.391h4.017zm-14.017 0v-7.391c0-5.714 4.13-8.46 8.983-9.609l-1.122-3.033c-6.85 1.579-11.878 5.76-11.878 12.632v7.391h4.017z" />
              </svg>
              <p className="text-xl text-gray-800 leading-relaxed font-serif pl-8 relative z-10 italic">
                {excerpt}
              </p>
            </div>

            <div className="flex-1">
              <h4 className="text-center font-bold text-gray-700 uppercase tracking-wider mb-6">Select Author Tone</h4>

              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {tones.map((tone) => {
                  const isSelected = selectedTone === tone.label;
                  let btnClass = "py-4 px-6 rounded-xl font-bold transition-all transform hover:scale-105 shadow-sm border-2 ";

                  if (isSelected && tone.isCorrect) {
                    btnClass += "bg-green-500 text-white border-green-600";
                  } else if (isSelected && !tone.isCorrect) {
                    btnClass += "bg-red-500 text-white border-red-600 animate-shake";
                  } else {
                    btnClass += "bg-white text-gray-700 border-gray-200 hover:border-indigo-400";
                  }

                  return (
                    <button
                      key={tone.label}
                      onClick={() => handleToneSelect(tone)}
                      disabled={hasAnswered}
                      className={btnClass}
                    >
                      {tone.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {feedback && (
              <div className={`p-4 rounded-lg font-medium text-center ${feedback.isError ? 'bg-red-100 text-red-800 border border-red-200' : 'bg-green-100 text-green-800 border border-green-200'}`}>
                {feedback.message}
              </div>
            )}
          </div>
        );
      }}
    </GameEngine>
  );
};
