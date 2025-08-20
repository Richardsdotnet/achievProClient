// src/modals/ConfirmDeleteModal.tsx
// YOU WILL NEED TO ADAPT THIS TO YOUR ACTUAL ConfirmDeleteModal.tsx FILE

import { forwardRef, useImperativeHandle, useRef } from 'react';
// ... other imports if any

// --- PROPS AND REF TYPES ---
interface ConfirmDeleteModalProps {
  onConfirm: () => void;
  onCancel: () => void;
}

export interface ConfirmDeleteModalRef {
  show: () => void;
  // MODIFIED: 'close' now accepts an optional callback
  close: (callback?: () => void) => void;
}

// --- COMPONENT ---
export const ConfirmDeleteModal = forwardRef<ConfirmDeleteModalRef, ConfirmDeleteModalProps>(
  ({ onConfirm, onCancel }, ref) => {
    const dialogRef = useRef<HTMLDialogElement>(null);

    useImperativeHandle(ref, () => ({
      show: () => dialogRef.current?.showModal(),
      // MODIFIED: Call the provided callback after the dialog closes
      close: (callback) => {
        dialogRef.current?.close();
        // Use a tiny timeout to ensure the browser has rendered the close
        setTimeout(() => {
          if (callback) callback();
        }, 0);
      },
    }));

    return (
      <dialog
        ref={dialogRef}
        onClose={onCancel} // This fires if closed via ESC key or dialog.close()
        className="p-0 border-none bg-transparent rounded-xl shadow-2xl w-full max-w-sm animate-fade-in-up"
      >
        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl text-center">
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Confirm Deletion</h3>
          <p className="text-gray-700 dark:text-gray-300 mb-6">Are you sure you want to delete this achievement? This action cannot be undone.</p>
          <div className="flex justify-center space-x-4">
            <button
              type="button"
              onClick={onCancel}
              className="bg-gray-200 text-gray-800 font-semibold px-4 py-2 rounded-lg hover:bg-gray-300 transition-all duration-200 transform hover:scale-105"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={onConfirm}
              className="bg-red-600 text-white font-semibold px-4 py-2 rounded-lg shadow-md hover:bg-red-700 transition-all duration-200 transform hover:scale-105"
            >
              Delete
            </button>
          </div>
        </div>
      </dialog>
    );
  }
);