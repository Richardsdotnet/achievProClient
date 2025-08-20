import React, { useState, useEffect } from 'react';
import { apiService } from '../../apiService';

// --- PROPS TYPE ---
interface WeeklyProductivityIndexProps {
  launchParams: string;
}

// --- COMPONENT ---
export const WeeklyProductivityIndex: React.FC<WeeklyProductivityIndexProps> = ({ launchParams }) => {
  const [index, setIndex] = useState(0);
  const [totalAchievements, setTotalAchievements] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  // UPDATED: The target score is now 100, making the index grow more slowly.
  const fixedWeeklyTargetScore = 100; 

  useEffect(() => {
    const fetchAndCalculate = async () => {
      setIsLoading(true);
      setError(null);
      try {
        if (!launchParams) return;

        // Fetch all achievements from the API
        const allAchievements = await apiService.getAllAchievements(launchParams);

        // Filter achievements from the last 7 days
        const oneWeekAgo = new Date();
        oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);

        const recentAchievements = allAchievements.filter(ach => {
          const achDate = new Date(ach.dateAchieved);
          return achDate >= oneWeekAgo;
        });

        // Calculate the total score of recent achievements
        const totalScore = recentAchievements.reduce((sum, ach) => sum + ach.rating, 0);
        
        // FIX: Use a fixed target score for a stable percentage calculation
        let normalizedIndex = 0;
        if (fixedWeeklyTargetScore > 0) {
          normalizedIndex = (totalScore / fixedWeeklyTargetScore) * 100;
        }

        setIndex(normalizedIndex);
        setTotalAchievements(recentAchievements.length);
      } catch (err) {
        console.error('Failed to calculate productivity:', err);
        setError('Failed to load productivity data.');
      } finally {
        setIsLoading(false);
      }
    };

    fetchAndCalculate();
  }, [launchParams]);

  const getBarColor = (percentage: number): string => {
    if (percentage > 80) return 'bg-green-500';
    if (percentage > 50) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  const getMessage = (count: number, percentage: number): string => {
    if (count === 0) {
      return "No achievements this week. Time to get started!";
    }
    if (percentage >= 100) {
        return "Target crushed! You've gone above and beyond this week.";
    }
    if (percentage > 80) {
      return "Excellent! You're on fire this week.";
    }
    if (percentage > 50) {
      return "Good progress! Keep up the effort.";
    }
    return "You've made a start! Every little bit counts.";
  };

  if (isLoading) {
    return (
      <div className="bg-gray-800/50 backdrop-blur-sm p-6 rounded-lg shadow-md animate-fade-in-up">
        <p className="text-lg text-white font-semibold text-center">Calculating weekly productivity...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-500/50 backdrop-blur-sm p-6 rounded-lg shadow-md animate-fade-in-up">
        <p className="text-lg text-white font-semibold text-center">{error}</p>
      </div>
    );
  }
  
  // FIX: Use Math.min() to ensure the progress bar's width doesn't exceed 100%
  const cappedIndex = Math.min(100, index);
  const barColor = getBarColor(cappedIndex);
  const messageText = getMessage(totalAchievements, index);
  const achievementText = totalAchievements === 1 ? 'achievement' : 'achievements';

  return (
    <div className="bg-gray-800/50 backdrop-blur-sm p-6 rounded-lg shadow-md animate-fade-in-up text-left">
      <h3 className="text-xl font-bold text-white mb-2">Weekly Productivity Index</h3>
      <p className="text-sm text-gray-400 mb-4">{messageText}</p>

      <div className="flex justify-between items-baseline">
        {/* The displayed number can still be over 100% to show over-achievement */}
        <span className="text-4xl font-extrabold text-indigo-400">{index.toFixed(0)}%</span>
        <span className="text-sm text-gray-400">{totalAchievements} {achievementText}</span>
      </div>

      <div className="w-full h-3 bg-gray-600 rounded-full mt-4">
        <div
          className={`h-3 ${barColor} rounded-full transition-all duration-500 ease-in-out`}
          style={{ width: `${cappedIndex}%` }}
        ></div>
      </div>
    </div>
  );
}
