import React from 'react';
import { Logo } from '../ui/Logo';

interface HomePageProps {
  onGetStarted: () => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onGetStarted }) => {
  const headline = "Master Your Day, One Achievement at a Time.";

  return (
    <div className="bg-gray-900 text-white min-h-screen overflow-y-auto flex flex-col relative">
      <header className="sticky top-0 w-full p-6 flex justify-between items-center z-20 bg-gray-900/50 backdrop-blur-sm">
        <Logo isDarkMode={true} />
      </header>
      <main className="flex-grow flex flex-col items-center justify-start text-center p-4 md:p-6 z-10 min-h-0">
        <div className="max-w-3xl animate-fade-in-slow">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4">
            {headline.split(' ').map((word, index) => (
              <span key={`${word}-${index}`} className="inline-block animate-fade-in-up" style={{ animationDelay: `${index * 100}ms` }}>
                {word}&nbsp;
              </span>
            ))}
          </h1>
          <p className="text-lg md:text-xl text-gray-300 mb-8 max-w-2xl mx-auto animate-fade-in-up" style={{ animationDelay: '1000ms' }}>
            In a world of constant distraction, personal development begins with accountability. Track your small wins, celebrate your progress, and build the focus you need to succeed.
          </p>
          <button
            onClick={onGetStarted}
            className="bg-indigo-500 text-white font-bold text-lg px-8 py-4 rounded-full shadow-lg hover:bg-indigo-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-all duration-300 transform hover:-translate-y-1 hover:shadow-2xl animate-fade-in-up"
            style={{ animationDelay: '1200ms' }}
          >
            Get Started
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-10 md:mt-16 w-full max-w-5xl animate-fade-in-slow">
          <div className="p-6 bg-gray-800/50 backdrop-blur-sm rounded-xl text-left shadow-lg animate-slide-in-bottom border border-gray-700 transition-transform duration-500 ease-out hover:bg-gray-800 hover:-translate-y-3" style={{ animationDelay: '1400ms' }}>
            <svg className="w-12 h-12 text-indigo-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
            <h3 className="text-xl font-bold mb-2 text-white">Fight Distraction</h3>
            <p className="text-gray-400">Hold yourself accountable by logging tangible successes. It’s a powerful way to refocus your energy away from digital noise.</p>
          </div>
          <div className="p-6 bg-gray-800/50 backdrop-blur-sm rounded-xl text-left shadow-lg animate-slide-in-bottom border border-gray-700 transition-transform duration-500 ease-out hover:bg-gray-800 hover:-translate-y-3" style={{ animationDelay: '1550ms' }}>
            <svg className="w-12 h-12 text-indigo-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 17v-2a4 4 0 00-4-4H3V9h2a4 4 0 004-4V3l4 4-4 4v2a4 4 0 004 4h2v2h-2a4 4 0 00-4 4z"></path></svg>
            <h3 className="text-xl font-bold mb-2 text-white">Celebrate Small Wins</h3>
            <p className="text-gray-400">Personal development is built on small, consistent steps. Tracking your achievements helps you see your progress and stay motivated.</p>
          </div>
          <div className="p-6 bg-gray-800/50 backdrop-blur-sm rounded-xl text-left shadow-lg animate-slide-in-bottom border border-gray-700 transition-transform duration-500 ease-out hover:bg-gray-800 hover:-translate-y-3" style={{ animationDelay: '1700ms' }}>
            <svg className="w-12 h-12 text-indigo-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path></svg>
            <h3 className="text-xl font-bold mb-2 text-white">Build Real Focus</h3>
            <p className="text-gray-400">By consciously noting your successes, you train your brain to seek out and repeat positive actions, building powerful long-term focus.</p>
          </div>
        </div>
      </main>
    </div>
  );
};
