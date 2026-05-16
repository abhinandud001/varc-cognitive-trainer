import React, { createContext, useContext, useReducer, type ReactNode } from 'react';

export type ErrorTag =
  | 'Misread'
  | 'Logical distortion'
  | 'Tone confusion'
  | 'Scope error'
  | 'Time panic'
  | 'Assumption failure'
  | 'Over-inference'
  | 'Extreme Word Trap'
  | 'Narrow Scope'
  | 'Broad Scope'
  | 'Missing Intent'
  | 'Trap Misclassification';

export interface GameResult {
  gameId: string;
  xpEarned: number;
  timeSpent: number;
  errorTags: ErrorTag[];
  completedAt: string;
}

export interface GameState {
  totalXp: number;
  errorTagCounts: Record<string, number>;
  unlockedGames: string[];
  history: GameResult[];
}

type GameAction =
  | { type: 'ADD_RESULT'; payload: GameResult }
  | { type: 'UNLOCK_GAME'; payload: string };

const initialState: GameState = {
  totalXp: 0,
  errorTagCounts: {},
  unlockedGames: ['trap-assassin', 'thesis-hunter', 'tone-radar'],
  history: [],
};

const gameReducer = (state: GameState, action: GameAction): GameState => {
  switch (action.type) {
    case 'ADD_RESULT': {
      const newXp = state.totalXp + action.payload.xpEarned;
      const newErrorTagCounts = { ...state.errorTagCounts };

      action.payload.errorTags.forEach(tag => {
        newErrorTagCounts[tag] = (newErrorTagCounts[tag] || 0) + 1;
      });

      return {
        ...state,
        totalXp: newXp,
        errorTagCounts: newErrorTagCounts,
        history: [...state.history, action.payload],
      };
    }
    case 'UNLOCK_GAME': {
      if (state.unlockedGames.includes(action.payload)) return state;
      return {
        ...state,
        unlockedGames: [...state.unlockedGames, action.payload]
      };
    }
    default:
      return state;
  }
};

const GameContext = createContext<{
  state: GameState;
  dispatch: React.Dispatch<GameAction>;
} | undefined>(undefined);

export const GameProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(gameReducer, initialState);

  return (
    <GameContext.Provider value={{ state, dispatch }}>
      {children}
    </GameContext.Provider>
  );
};

// useGame should be exported from a separate hook file in a real app to avoid Fast Refresh issues,
// but for MVP we will disable the rule for this line
// eslint-disable-next-line react-refresh/only-export-components
export const useGame = () => {
  const context = useContext(GameContext);
  if (context === undefined) {
    throw new Error('useGame must be used within a GameProvider');
  }
  return context;
};
