import React, { useState, useEffect, useRef, forwardRef, useImperativeHandle } from 'react';
import { Achievement, AchievementRequest } from '../../apiService';

// --- PROPS AND REF TYPES ---
interface AchievementFormModalProps {
  onSave: (data: AchievementRequest) => void;
  onCancel: () => void;
  currentAchievement: Achievement | null;
}

export interface AchievementFormModalRef {
  show: () => void;
  close: () => void;
}

const initialFormState: AchievementRequest = {
  title: '',
  description: '',
  rating: 0,
  dateAchieved: new Date().toISOString().split('T')[0],
};

// --- COMPONENT ---
export const AchievementFormModal = forwardRef<AchievementFormModalRef, AchievementFormModalProps>(
  ({ onSave, onCancel, currentAchievement }, ref) => {
    const [formData, setFormData] = useState<AchievementRequest>(initialFormState);
    const dialogRef = useRef<HTMLDialogElement>(null);

    // Expose show and close methods to the parent component
    useImperativeHandle(ref, () => ({
      show: () => dialogRef.current?.showModal(),
      close: () => dialogRef.current?.close(),
    }));

    // When the currentAchievement prop changes (i.e., when opening the modal for editing),
    // update the form data. Reset when creating a new one (currentAchievement is null).
    useEffect(() => {
      if (currentAchievement) {
        setFormData(currentAchievement);
      } else {
        setFormData(initialFormState);
      }
    }, [currentAchievement]);
    
    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const { name, value } = e.target;
      setFormData(prev => ({
        ...prev,
        [name]: name === 'rating' ? parseInt(value, 10) || 0 : value 
      }));
    };

    const handleSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      onSave(formData);
    };
    
    return (
      <dialog 
        ref={dialogRef} 
        onClose={onCancel} 
        className="p-0 border-none bg-transparent rounded-xl shadow-2xl w-full max-w-lg animate-fade-in-up"
      >
        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl">
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
            {currentAchievement ? 'Edit Achievement' : 'Add New Achievement'}
          </h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="title" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Title</label>
              <input type="text" id="title" name="title" value={formData.title} onChange={handleChange} required className="mt-1 block w-full px-3 py-2 bg-white dark:bg-gray-700 dark:text-white border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 transition-shadow" />
            </div>
            <div>
              <label htmlFor="description" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Description</label>
              <textarea id="description" name="description" value={formData.description} onChange={handleChange} rows={4} required className="mt-1 block w-full px-3 py-2 bg-white dark:bg-gray-700 dark:text-white border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 transition-shadow" />
            </div>
            <div>
              <label htmlFor="rating" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Rating (1-5)</label>
              <input type="number" id="rating" name="rating" value={formData.rating} onChange={handleChange} min="1" max="5" required className="mt-1 block w-full px-3 py-2 bg-white dark:bg-gray-700 dark:text-white border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 transition-shadow" />
            </div>
            <div>
              <label htmlFor="dateAchieved" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Date Achieved</label>
              <input 
                type="date" 
                id="dateAchieved" 
                name="dateAchieved" 
                value={formData.dateAchieved} 
                onChange={handleChange} 
                required 
                // FIX: Set the max attribute to the current date to prevent future dates
                max={new Date().toISOString().split('T')[0]} 
                className="mt-1 block w-full px-3 py-2 bg-white dark:bg-gray-700 dark:text-white border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 transition-shadow" 
              />
            </div>
            <div className="flex justify-end space-x-3 pt-4">
              <button type="button" onClick={onCancel} className="bg-gray-200 text-gray-800 font-semibold px-4 py-2 rounded-lg hover:bg-gray-300 transition-all duration-200 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-400">Cancel</button>
              <button type="submit" className="bg-indigo-600 text-white font-semibold px-4 py-2 rounded-lg shadow-md hover:bg-indigo-700 transition-all duration-200 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">Save</button>
            </div>
          </form>
        </div>
      </dialog>
    );
  }
);
