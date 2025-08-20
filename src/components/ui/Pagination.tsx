import React from 'react';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export const Pagination: React.FC<PaginationProps> = ({ currentPage, totalPages, onPageChange }) => {
  // Don't render the component if there's only one page or less.
  if (totalPages <= 1) {
    return null;
  }

  return (
    <div className="flex justify-center items-center space-x-4">
      <button 
        onClick={() => onPageChange(currentPage - 1)} 
        disabled={currentPage === 1} 
        className="px-4 py-2 bg-white text-gray-800 rounded-lg shadow-md disabled:opacity-50 disabled:cursor-not-allowed transition-transform transform hover:scale-105"
      >
        Previous
      </button>
      <span className="text-gray-700 dark:text-gray-300 font-medium">
        Page {currentPage} of {totalPages}
      </span>
      <button 
        onClick={() => onPageChange(currentPage + 1)} 
        disabled={currentPage === totalPages} 
        className="px-4 py-2 bg-white text-gray-800 rounded-lg shadow-md disabled:opacity-50 disabled:cursor-not-allowed transition-transform transform hover:scale-105"
      >
        Next
      </button>
    </div>
  );
};
