import { forwardRef, useImperativeHandle, useRef } from 'react';
import { Achievement } from '../../apiService';
import { StarRating } from '../ui/Rating'; // Import the StarRating component

// --- PROPS AND REF TYPES ---
interface AchievementDetailModalProps {
  achievement: Achievement | null;
  onEdit: (achievement: Achievement) => void;
  onDelete: (id: number) => void;
  onBack: () => void; // This will now go back to the achievements list page
  onCancel: () => void;
}

export interface AchievementDetailModalRef {
  show: () => void;
  close: (callback?: () => void) => void; // Accepts an optional callback
}

// --- COMPONENT ---
export const AchievementDetailModal = forwardRef<AchievementDetailModalRef, AchievementDetailModalProps>(
  ({ achievement, onEdit, onDelete, onBack, onCancel }, ref) => {
    const dialogRef = useRef<HTMLDialogElement>(null);

    useImperativeHandle(ref, () => ({
      show: () => dialogRef.current?.showModal(),
      close: (callback) => {
        dialogRef.current?.close();
        setTimeout(() => {
          if (callback) callback();
        }, 0);
      },
    }));

    // Don't render anything if there's no achievement selected
    if (!achievement) {
      return null;
    }

    return (
      <dialog
        ref={dialogRef}
        onClose={onCancel}
        className="p-0 border-none bg-transparent rounded-xl shadow-2xl w-full max-w-lg animate-fade-in-up"
      >
        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl flex flex-col max-h-[80vh]">
          <div className="flex-shrink-0">
            <div className="flex justify-between items-start mb-2">
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white">{achievement.title}</h3>
              <StarRating rating={achievement.rating} />
            </div>
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
              Achieved on: {achievement.dateAchieved}
            </p>
          </div>

          <div className="flex-grow overflow-y-auto my-4">
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed break-words">
              {achievement.description}
            </p>
          </div>

          <div className="flex justify-end space-x-3 mt-6 flex-shrink-0">
            <button
              onClick={onBack}
              className="bg-gray-200 text-gray-800 font-semibold px-4 py-2 rounded-lg hover:bg-gray-300 transition-all duration-200 transform hover:scale-105"
            >
              Back
            </button>
            <button
              onClick={() => onEdit(achievement)}
              className="bg-indigo-600 text-white font-semibold px-4 py-2 rounded-lg hover:bg-indigo-700 transition-all duration-200 transform hover:scale-105"
            >
              Edit
            </button>
            <button
              onClick={() => onDelete(achievement.id)}
              className="bg-red-600 text-white font-semibold px-4 py-2 rounded-lg hover:bg-red-700 transition-all duration-200 transform hover:scale-105"
            >
              Delete
            </button>
          </div>
        </div>
      </dialog>
    );
  }
);
