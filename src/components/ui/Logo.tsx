import React from 'react';

interface LogoProps {
  isDarkMode?: boolean;
}

export const Logo: React.FC<LogoProps> = ({ isDarkMode = false }) => (
  <div className="flex items-center space-x-2">
    <svg 
      className={`w-8 h-8 ${isDarkMode ? 'text-indigo-400' : 'text-indigo-600'}`} 
      fill="none" 
      stroke="currentColor" 
      viewBox="0 0 24 24"
    >
      <path 
        strokeLinecap="round" 
        strokeLinejoin="round" 
        strokeWidth="2" 
        d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
      ></path>
    </svg>
    <span className={`text-2xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
      AchievePro
    </span>
  </div>
);
