import React, { useState, useEffect } from 'react';
import { Logo } from '../ui/Logo';
import { Achievement } from '../../apiService';
import { WeeklyProductivityIndex } from '../ui/WeeklyProductivityIndex';

// --- PROPS TYPE ---
interface AppContentProps {
  onGoHome: () => void;
  onGoToAchievementsPage: () => void;
  launchParams: string;
  achievements: Achievement[];
  isLoading: boolean;
  onAddNew: () => void;
}

// --- Motivational Quotes ---
const motivationalQuotes = [
  "The future belongs to those who believe in the beauty of their dreams.",
  "The only way to do great work is to love what you do.",
  "Believe you can and you're halfway there.",
  "Success is not final, failure is not fatal: It is the courage to continue that counts.",
  "The best way to predict the future is to create it.",
  "Don't watch the clock; do what it does. Keep going.",
  "Your time is limited, don't waste it living someone else's life.",
  "What you get by achieving your goals is not as important as what you become by achieving your goals.",
  "The mind is everything. What you think you become.",
  "Strive not to be a success, but rather to be of value."
];

// --- COMPONENT ---
export const AppContent: React.FC<AppContentProps> = ({
  onGoHome,
  onGoToAchievementsPage,
  launchParams,
  achievements,
  isLoading,
  onAddNew,
}) => {
  const [randomQuote, setRandomQuote] = useState<string>('');
  const [quoteAnimClass, setQuoteAnimClass] = useState('animate-fade-in-up');

  useEffect(() => {
    // Initial quote
    let quoteIndex = Math.floor(Math.random() * motivationalQuotes.length);
    setRandomQuote(motivationalQuotes[quoteIndex]);

    const quoteInterval = setInterval(() => {
      setQuoteAnimClass('animate-fade-out-up');
      setTimeout(() => {
        quoteIndex = (quoteIndex + 1) % motivationalQuotes.length;
        setRandomQuote(motivationalQuotes[quoteIndex]);
        setQuoteAnimClass('animate-fade-in-up');
      }, 500);
    }, 5000);

    return () => clearInterval(quoteInterval);
  }, []);

  const getAchievementsMessage = (count: number): string => {
    if (count === 0) {
      return "You have no achievements recorded. Commence as soon as you can.";
    } else if (count === 1) {
      return `You have 1 achievement so far. Keep it up!`;
    } else if (count >= 2 && count <= 5) {
      return `You have a great start with ${count} achievements! Keep up the momentum.`;
    } else {
      return `You have ${count} achievements so far. Keep it up!`;
    }
  };

  const achievementsMessage = getAchievementsMessage(achievements.length);

  return (
    <div className="bg-gray-900 text-white h-screen flex font-sans animate-fade-in-slow overflow-hidden">
      {/* --- Left Sidebar (Hidden on mobile) --- */}
      <aside className="hidden md:flex w-72 flex-shrink-0 bg-gray-950/30 p-6 flex-col gap-4">
        <div className="mb-6 flex justify-between items-center">
          <Logo isDarkMode={true} />
        </div>
        
        {/* FIX: Move the Home button to the top of the action list and change its styling */}
        <button onClick={onGoHome} className="w-full flex items-center space-x-3 bg-indigo-500 text-white font-semibold px-4 py-3 rounded-lg shadow-md hover:bg-indigo-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-all duration-200 transform hover:scale-105 text-left">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline></svg>
          <span>Home</span>
        </button>

        <h2 className="text-lg font-semibold text-gray-300 mt-4">Actions</h2>
        <button
          onClick={onAddNew}
          className="w-full flex items-center space-x-3 bg-indigo-500 text-white font-semibold px-4 py-3 rounded-lg shadow-md hover:bg-indigo-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-indigo-500 transition-all duration-200 transform hover:scale-105 text-left"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
          <span>Add Achievement</span>
        </button>
        <button
          onClick={onGoToAchievementsPage}
          className="w-full flex items-center space-x-3 bg-indigo-500 text-white font-semibold px-4 py-3 rounded-lg shadow-md hover:bg-indigo-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-indigo-500 transition-all duration-200 transform hover:scale-105 text-left"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 14h6M4 18h6M14 8h6M14 12h6M14 16h6"></path><path d="M4 8h6"></path><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect></svg>
          <span>View All Achievements</span>
        </button>
      </aside>

      {/* --- Main Content Area --- */}
      <main className="flex-grow flex items-center justify-center p-4 sm:p-6 lg:p-8 overflow-y-auto">
        {isLoading ? (
          <div className="text-center text-gray-400">Loading...</div>
        ) : (
          <div className="text-center max-w-2xl w-full space-y-8">
            {/* Main content centered */}
            <div className="space-y-4">
              <h2 className="text-5xl font-bold text-white animate-fade-in-up" style={{ animationDelay: '0ms' }}>Welcome Back!</h2>
              <div className="h-20 flex items-center justify-center">
                <p className={`text-lg text-gray-400 font-serif italic mb-4 ${quoteAnimClass}`} style={{ animationDelay: '200ms' }}>
                  "{randomQuote}"
                </p>
              </div>
              <div className="h-10 flex items-center justify-center">
                <p className="text-xl text-red-400 animate-fade-in-up" style={{ animationDelay: '400ms' }}>
                  Each entry is a step forward. Celebrate your progress and hold yourself accountable.
                </p>
              </div>
            </div>

            {/* Productivity Index and Achievement Message in a vertical stack */}
            <div className="flex flex-col justify-center items-center gap-6 animate-fade-in-up" style={{ animationDelay: '600ms' }}>
              <div className="w-full">
                <WeeklyProductivityIndex launchParams={launchParams} />
              </div>
              <div className="w-full bg-gray-800/50 backdrop-blur-sm p-6 rounded-lg shadow-md">
                <p className="text-lg text-red-400 font-semibold">{achievementsMessage}</p>
              </div>
            </div>

            {/* A small "Actions" bar for mobile view only */}
            <div className="md:hidden flex flex-col sm:flex-row justify-center gap-4 mt-8 animate-fade-in-up" style={{ animationDelay: '800ms' }}>
              <button onClick={onAddNew} className="w-full sm:w-auto bg-indigo-500 text-white font-semibold px-6 py-3 rounded-lg shadow-md hover:bg-indigo-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-all duration-200 transform hover:scale-105">
                Add New Achievement
              </button>
              <button onClick={onGoToAchievementsPage} className="w-full sm:w-auto bg-indigo-500 text-white font-semibold px-6 py-3 rounded-lg shadow-md hover:bg-indigo-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-all duration-200 transform hover:scale-105">
                View All Achievements
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};
