import React, { useState, useEffect } from 'react';
import { Logo } from '../ui/Logo';
import { StarRating } from '../ui/Rating';
import { Achievement } from '../../apiService';

// --- PROPS TYPE ---
interface AchievementsPageProps {
  onBack: () => void;
  achievements: Achievement[];
  isLoading: boolean;
  onSelectAchievement: (achievement: Achievement) => void;
  onAddNewAchievement: () => void;
}

// --- COMPONENT ---
export const AchievementsPage: React.FC<AchievementsPageProps> = ({ 
  onBack,
  achievements,
  isLoading,
  onSelectAchievement,
  onAddNewAchievement,
}) => {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  // Calculate total pages
  const totalPages = Math.ceil(achievements.length / itemsPerPage);

  // Get achievements for the current page
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentAchievements = achievements.slice(startIndex, endIndex);

  // Handlers for pagination buttons
  const handleNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(prev => prev + 1);
    }
  };

  const handlePrevPage = () => {
    if (currentPage > 1) {
      setCurrentPage(prev => prev - 1);
    }
  };

  // Reset to the first page whenever the list of achievements changes
  useEffect(() => {
    setCurrentPage(1);
  }, [achievements]);

  return (
    // FIX: Removed 'overflow-hidden' from the main container
    <div className="bg-gray-900 text-white h-screen flex flex-col font-sans animate-fade-in-slow">
      <div className="max-w-7xl mx-auto w-full p-4 sm:p-6 lg:p-8 flex flex-col flex-grow">
        <header className="mb-6 flex justify-between items-center flex-shrink-0">
          <Logo isDarkMode={true} />
          <button onClick={onBack} className="text-indigo-400 font-semibold hover:text-indigo-300 transition-colors">
            Back
          </button>
        </header>

        {/* FIX: Removed 'overflow-hidden' from the main content area */}
        <main className="flex-grow flex flex-col items-center justify-center">
          {isLoading ? (
            <div className="text-center text-gray-400">Loading achievements...</div>
          ) : (
            <div className="w-full max-w-2xl bg-gray-800/50 backdrop-blur-sm p-6 rounded-lg shadow-xl animate-fade-in-up">
              <h2 className="text-3xl font-bold text-white mb-6 text-center">Your Achievements</h2>

              {achievements.length === 0 ? (
                <p className="text-center text-gray-400">No achievements yet. Click "Add New" to get started!</p>
              ) : (
                // FIX: Added a new div with `overflow-y-auto` and `max-h-[400px]`
                // to make the list of achievements scrollable, allowing the
                // pagination controls to be visible.
                <div className="overflow-y-auto max-h-[400px]">
                  <ul className="space-y-4 mb-6">
                    {currentAchievements.map((ach: Achievement) => (
                      <li key={ach.id} className="bg-gray-700 p-4 rounded-lg shadow-md flex items-center justify-between">
                        <button
                          type="button"
                          onClick={() => onSelectAchievement(ach)}
                          className="flex-grow text-left p-0 bg-transparent border-none cursor-pointer group"
                        >
                          <h4 className="text-xl font-semibold text-white group-hover:text-indigo-300 transition-colors">{ach.title}</h4>
                          <p className="text-sm text-gray-400">Achieved on: {ach.dateAchieved}</p>
                          <div className="mt-2">
                            <StarRating rating={ach.rating} />
                          </div>
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Pagination Controls */}
              {totalPages > 1 && (
                <div className="flex justify-between items-center mt-6">
                  <button
                    onClick={handlePrevPage}
                    disabled={currentPage === 1}
                    className="bg-indigo-500 text-white font-semibold px-4 py-2 rounded-lg shadow-md hover:bg-indigo-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 transform hover:scale-105"
                  >
                    Previous
                  </button>
                  <span className="text-lg text-gray-300">
                    Page {currentPage} of {totalPages}
                  </span>
                  <button
                    onClick={handleNextPage}
                    disabled={currentPage === totalPages}
                    className="bg-indigo-500 text-white font-semibold px-4 py-2 rounded-lg shadow-md hover:bg-indigo-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 transform hover:scale-105"
                  >
                    Next
                  </button>
                </div>
              )}
              
              <div className="mt-8 text-center">
                <button
                  onClick={onAddNewAchievement}
                  className="bg-green-500 text-white font-semibold px-6 py-3 rounded-lg shadow-md hover:bg-green-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 transition-all duration-200 transform hover:scale-105"
                >
                  Add New Achievement
                </button>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};
