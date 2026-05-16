import { useState } from 'react';
import { Dashboard } from './components/dashboard/Dashboard';
import { TrapAssassin } from './games/TrapAssassin';
import { ThesisHunter } from './games/ThesisHunter';
import { ToneRadar } from './games/ToneRadar';

function App() {
  const [activeGameId, setActiveGameId] = useState<string | null>(null);

  const handleExitGame = () => {
    setActiveGameId(null);
  };

  return (
    <div className="min-h-screen bg-gray-100 font-sans text-gray-900">
      {/* Global Navigation / Header */}
      <nav className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between shadow-sm sticky top-0 z-50">
        <div className="flex items-center space-x-3 cursor-pointer" onClick={handleExitGame}>
          <div className="w-8 h-8 bg-indigo-600 rounded flex items-center justify-center text-white font-black italic">V</div>
          <span className="font-black text-xl tracking-tight">VARC <span className="text-indigo-600 font-normal">Trainer</span></span>
        </div>

        {activeGameId && (
          <button
            onClick={handleExitGame}
            className="text-sm font-bold text-gray-500 hover:text-gray-800 transition-colors"
          >
            Leave Session
          </button>
        )}
      </nav>

      {/* Main Content Area */}
      <main className="p-4 md:p-8">
        {!activeGameId && <Dashboard onSelectGame={setActiveGameId} />}

        {activeGameId === 'trap-assassin' && <TrapAssassin onExit={handleExitGame} />}
        {activeGameId === 'thesis-hunter' && <ThesisHunter onExit={handleExitGame} />}
        {activeGameId === 'tone-radar' && <ToneRadar onExit={handleExitGame} />}
      </main>
    </div>
  );
}

export default App;
