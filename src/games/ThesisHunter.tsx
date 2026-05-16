import React, { useState } from 'react';
import { GameEngine } from '../components/engine/GameEngine';

export const ThesisHunter: React.FC<{ onExit: () => void }> = ({ onExit }) => {
  const [thesis, setThesis] = useState('');
  const [summary, setSummary] = useState('');
  const [purpose, setPurpose] = useState('');
  const [feedback, setFeedback] = useState<string | null>(null);

  const passage = `The advent of hyper-connectivity was heralded as the ultimate democratizer of knowledge, promising a utopian expanse where information would flow untethered by geographical or socio-economic barriers. However, contemporary sociological analyses reveal a paradoxical contraction of intellectual horizons. Rather than fostering a diverse marketplace of ideas, algorithmic curation has engineered epistemic enclosures—digital echo chambers that reinforce pre-existing biases while systematically filtering out cognitive dissonance. This phenomenon does not merely insulate individuals from opposing viewpoints; it fundamentally alters the neurology of belief formation, rendering the modern subject increasingly vulnerable to polarization and less capable of navigating ideological nuance. Consequently, the architecture of the internet, ostensibly designed to expand the mind, now serves primarily to domesticate it.`;

  // MVP Mock Validation Logic
  // In a real app, this would be handled by an AI/LLM backend evaluating semantic similarity.
  const requiredKeywords = {
    thesis: ['algorithmic', 'curation', 'echo', 'chambers', 'polarization', 'belief', 'limits', 'restricts', 'contracts', 'narrows'],
    summary: ['algorithms', 'echo chambers', 'polarize', 'limit', 'information', 'biases'],
    purpose: ['critique', 'argue', 'demonstrate', 'show', 'warn', 'paradox']
  };

  const evaluateText = (text: string, type: 'thesis' | 'summary' | 'purpose') => {
    const lower = text.toLowerCase();
    const matches = requiredKeywords[type].filter(kw => lower.includes(kw));
    return matches.length;
  };

  return (
    <GameEngine
      gameId="thesis-hunter"
      title="Thesis Hunter"
      description="Read the dense passage below. Distill its core argument by creating a one-sentence thesis, a 10-word summary, and identifying the author's primary purpose."
      timeLimit={120}
      onExit={onExit}
    >
      {({ addError, finishGame }) => {

        const handleSubmit = (e: React.FormEvent) => {
          e.preventDefault();

          if (!thesis || !summary || !purpose) {
            setFeedback("Please fill out all fields.");
            return;
          }

          const wordCount = summary.trim().split(/\s+/).length;
          if (wordCount > 12) {
            addError('Broad Scope');
            setFeedback(`Summary too long (${wordCount} words). Keep it to ~10 words.`);
            return;
          }

          const thesisScore = evaluateText(thesis, 'thesis');
          const purposeScore = evaluateText(purpose, 'purpose');

          if (thesisScore < 2) {
            addError('Narrow Scope');
            setFeedback("Your thesis missed the core mechanism (algorithms/echo chambers causing polarization). Try again.");
            return;
          }

          if (purposeScore === 0) {
            addError('Missing Intent');
            setFeedback("Your purpose statement missed the author's intent (to critique or warn). Try again.");
            return;
          }

          // Success
          setFeedback("Excellent compression. You successfully extracted the structural skeleton of the passage.");
          setTimeout(() => {
            finishGame(150); // 150 Base XP
          }, 2000);
        };

        return (
          <div className="flex flex-col h-full space-y-6">
            <div className="bg-amber-50 p-6 rounded-lg border border-amber-200 text-gray-800 leading-relaxed shadow-inner">
              <p>{passage}</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5 flex-1">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1">1. One-Sentence Thesis</label>
                <textarea
                  value={thesis}
                  onChange={e => setThesis(e.target.value)}
                  placeholder="State the primary argument of the passage in one comprehensive sentence..."
                  className="w-full p-3 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
                  rows={2}
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1">
                  2. 10-Word Summary <span className="font-normal text-gray-500">({summary.trim() ? summary.trim().split(/\s+/).length : 0}/10 words)</span>
                </label>
                <input
                  type="text"
                  value={summary}
                  onChange={e => setSummary(e.target.value)}
                  placeholder="Compress the idea into roughly 10 words..."
                  className="w-full p-3 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1">3. Author's Purpose</label>
                <input
                  type="text"
                  value={purpose}
                  onChange={e => setPurpose(e.target.value)}
                  placeholder="e.g., 'To critique...', 'To demonstrate...'"
                  className="w-full p-3 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
                />
              </div>

              {feedback && (
                <div className={`p-3 rounded-md text-sm font-medium ${feedback.includes('Excellent') ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                  {feedback}
                </div>
              )}

              <button
                type="submit"
                className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-4 rounded-lg transition-colors"
              >
                SUBMIT ANALYSIS
              </button>
            </form>
          </div>
        );
      }}
    </GameEngine>
  );
};
