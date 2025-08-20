// src/context/AchievementsContext.tsx

import { createContext, useContext } from 'react';
import { Achievement } from '../apiService'; // Adjust the path if apiService is in a different location

// --- CONTEXT TYPE DEFINITION ---
interface AchievementsContextType {
  achievements: Achievement[];
  isLoading: boolean;
  onSelectAchievement: (achievement: Achievement) => void;
  onAddNew: () => void;
}

// --- CREATE CONTEXT ---
// Initialize with null, and cast to AchievementsContextType | null
export const AchievementsContext = createContext<AchievementsContextType | null>(null);

// --- CUSTOM HOOK FOR CONSUMPTION ---
export const useAchievements = () => {
  const context = useContext(AchievementsContext);
  if (!context) {
    // This error will be thrown if useAchievements is called outside of the provider
    throw new Error('useAchievements must be used within an AchievementsProvider');
  }
  return context;
};
