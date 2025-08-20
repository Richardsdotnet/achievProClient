import React from 'react';

interface MessageDisplayProps {
  message: string;
  type: 'success' | 'error';
}

export const MessageDisplay: React.FC<MessageDisplayProps> = ({ message, type }) => {
  const baseClasses = "fixed top-5 left-1/2 -translate-x-1/2 z-[60] p-4 text-sm rounded-lg shadow-lg transition-all duration-300 ease-in-out transform";
  const typeClasses = type === 'success' 
    ? "bg-green-100 text-green-800 dark:bg-green-800 dark:text-green-100" 
    : "bg-red-100 text-red-800 dark:bg-red-800 dark:text-red-100";
  
  // Animate in when there's a message, animate out when it's gone
  const animationClass = message 
    ? 'opacity-100 translate-y-0' 
    : 'opacity-0 -translate-y-10 pointer-events-none';

  return (
    <div className={`${baseClasses} ${typeClasses} ${animationClass}`} role="alert">
      <span className="font-medium">{message}</span>
    </div>
  );
};
