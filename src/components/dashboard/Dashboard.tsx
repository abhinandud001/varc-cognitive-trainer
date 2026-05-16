import React from 'react';
import { useGame } from '../../context/GameContext';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';
import { ShieldAlert, BookOpen, Brain, Zap, Target, Lock } from 'lucide-react';

interface DashboardProps {
  onSelectGame: (gameId: string) => void;
}

const ALL_GAMES = [
  { id: 'trap-assassin', title: 'Trap Assassin', category: 'Logic', icon: ShieldAlert, color: 'bg-red-500' },
  { id: 'thesis-hunter', title: 'Thesis Hunter', category: 'Reading', icon: BookOpen, color: 'bg-blue-500' },
  { id: 'tone-radar', title: 'Tone Radar', category: 'Verbal', icon: Target, color: 'bg-purple-500' },
  { id: 'mindpulse-rc', title: 'MindPulse RC', category: 'Reading', icon: Brain, color: 'bg-gray-400', locked: true },
  { id: 'passage-architect', title: 'Passage Architect', category: 'Structure', icon: Lock, color: 'bg-gray-400', locked: true },
  { id: 'logic-flow-runner', title: 'Logic Flow Runner', category: 'Logic', icon: Lock, color: 'bg-gray-400', locked: true },
  { id: 'philosophy-dungeon', title: 'Philosophy Dungeon', category: 'Abstract', icon: Lock, color: 'bg-gray-400', locked: true },
  { id: 'mechanism-lab', title: 'Mechanism Lab', category: 'Science', icon: Lock, color: 'bg-gray-400', locked: true },
  { id: 'evidence-lock', title: 'Evidence Lock', category: 'Logic', icon: Lock, color: 'bg-gray-400', locked: true },
  { id: 'bridge-builder', title: 'Bridge Builder', category: 'Logic', icon: Lock, color: 'bg-gray-400', locked: true },
  { id: 'logical-sniper', title: 'Logical Sniper', category: 'Logic', icon: Lock, color: 'bg-gray-400', locked: true },
  { id: 'compression-master', title: 'Compression Master', category: 'Verbal', icon: Lock, color: 'bg-gray-400', locked: true },
  { id: 'sequence-forge', title: 'Sequence Forge', category: 'Verbal', icon: Lock, color: 'bg-gray-400', locked: true },
  { id: 'intruder-hunt', title: 'Intruder Hunt', category: 'Verbal', icon: Lock, color: 'bg-gray-400', locked: true },
  { id: 'cognitive-marathon', title: 'Cognitive Marathon', category: 'Tactical', icon: Lock, color: 'bg-gray-400', locked: true },
  { id: 'velocity-reader', title: 'Velocity Reader', category: 'Reading', icon: Lock, color: 'bg-gray-400', locked: true },
  { id: '40-min-warzone', title: '40-Minute Warzone', category: 'Tactical', icon: Lock, color: 'bg-gray-400', locked: true },
  { id: 'mistake-detective', title: 'Mistake Detective', category: 'Meta', icon: Lock, color: 'bg-gray-400', locked: true },
  { id: 'genre-arena', title: 'Genre Arena', category: 'Meta', icon: Lock, color: 'bg-gray-400', locked: true },
  { id: '99-percentile-trials', title: '99 Percentile Trials', category: 'Elite', icon: Lock, color: 'bg-gray-400', locked: true },
];

export const Dashboard: React.FC<DashboardProps> = ({ onSelectGame }) => {
  const { state } = useGame();

  // Calculate skills based on games played for the Radar Chart
  const skillData = [
    { subject: 'Trap Resistance', A: state.totalXp > 0 ? Math.min(100, 40 + (state.history.filter(h => h.gameId === 'trap-assassin').length * 20)) : 20, fullMark: 100 },
    { subject: 'Main Idea', A: state.totalXp > 0 ? Math.min(100, 30 + (state.history.filter(h => h.gameId === 'thesis-hunter').length * 25)) : 20, fullMark: 100 },
    { subject: 'Tone Detection', A: state.totalXp > 0 ? Math.min(100, 35 + (state.history.filter(h => h.gameId === 'tone-radar').length * 20)) : 20, fullMark: 100 },
    { subject: 'Reading Speed', A: state.totalXp > 0 ? 45 : 20, fullMark: 100 },
    { subject: 'Logic Precision', A: state.totalXp > 0 ? 50 : 20, fullMark: 100 },
    { subject: 'Endurance', A: state.totalXp > 0 ? 30 : 20, fullMark: 100 },
  ];

  // Format error tags for the Bar Chart
  const errorData = Object.entries(state.errorTagCounts).map(([name, count]) => ({
    name,
    count
  })).sort((a, b) => b.count - a.count); // Sort by highest count

  return (
    <div className="max-w-7xl mx-auto p-6 space-y-8">

      {/* Header Profile Section */}
      <div className="bg-gray-900 rounded-2xl p-8 text-white flex flex-col md:flex-row justify-between items-center shadow-xl">
        <div className="flex items-center space-x-6 mb-6 md:mb-0">
          <div className="w-24 h-24 bg-indigo-600 rounded-full flex items-center justify-center border-4 border-indigo-400 shadow-lg">
            <Zap size={40} className="text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-black tracking-tight">Cognitive Athlete</h1>
            <p className="text-indigo-300 font-medium flex items-center mt-1">
              <span className="bg-indigo-900 px-3 py-1 rounded-full text-xs uppercase tracking-wider mr-3 border border-indigo-700">Rank: Novice</span>
              {state.history.length} Training Sessions Completed
            </p>
          </div>
        </div>
        <div className="text-center bg-gray-800 px-10 py-6 rounded-xl border border-gray-700">
          <p className="text-gray-400 text-sm font-bold uppercase tracking-wider mb-1">Total XP</p>
          <p className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">
            {state.totalXp.toLocaleString()}
          </p>
        </div>
      </div>

      {/* Analytics Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

        {/* Radar Chart */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200">
          <h2 className="text-xl font-bold text-gray-800 mb-6 flex items-center">
            <Target className="mr-2 text-indigo-500" /> Cognitive Skill Profile
          </h2>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="70%" data={skillData}>
                <PolarGrid stroke="#e5e7eb" />
                <PolarAngleAxis dataKey="subject" tick={{ fill: '#4b5563', fontSize: 12, fontWeight: 600 }} />
                <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                <Radar name="Skills" dataKey="A" stroke="#6366f1" strokeWidth={3} fill="#6366f1" fillOpacity={0.3} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Error Bar Chart */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200">
          <h2 className="text-xl font-bold text-gray-800 mb-6 flex items-center">
            <Brain className="mr-2 text-red-500" /> Cognitive Weakness Map
          </h2>
          <div className="h-[300px] w-full">
            {errorData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={errorData} layout="vertical" margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f3f4f6" />
                  <XAxis type="number" hide />
                  <YAxis dataKey="name" type="category" width={140} tick={{ fill: '#4b5563', fontSize: 12, fontWeight: 500 }} axisLine={false} tickLine={false} />
                  <Tooltip
                    cursor={{ fill: '#f3f4f6' }}
                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  />
                  <Bar dataKey="count" fill="#ef4444" radius={[0, 4, 4, 0]} barSize={24} />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-gray-400">
                <ShieldAlert size={48} className="mb-4 opacity-50" />
                <p className="font-medium">No errors recorded yet.</p>
                <p className="text-sm">Complete training sessions to map your weaknesses.</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Game Slots */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-6 px-2">Training Modules</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {ALL_GAMES.map((game) => {
            const isUnlocked = state.unlockedGames.includes(game.id);
            const Icon = game.icon;

            return (
              <div
                key={game.id}
                onClick={() => isUnlocked ? onSelectGame(game.id) : null}
                className={`
                  relative rounded-xl p-5 flex flex-col items-center justify-center text-center h-48 transition-all
                  ${isUnlocked
                    ? 'bg-white border-2 border-gray-100 shadow-sm hover:border-indigo-400 hover:shadow-md cursor-pointer transform hover:-translate-y-1'
                    : 'bg-gray-50 border border-gray-200 opacity-60 cursor-not-allowed'
                  }
                `}
              >
                {!isUnlocked && (
                  <div className="absolute top-3 right-3 text-gray-400">
                    <Lock size={16} />
                  </div>
                )}

                <div className={`w-14 h-14 rounded-full flex items-center justify-center mb-4 text-white shadow-sm ${isUnlocked ? game.color : 'bg-gray-400'}`}>
                  <Icon size={24} />
                </div>

                <h3 className={`font-bold text-sm leading-tight mb-1 ${isUnlocked ? 'text-gray-800' : 'text-gray-500'}`}>
                  {game.title}
                </h3>

                <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
                  {game.category}
                </span>
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
};
