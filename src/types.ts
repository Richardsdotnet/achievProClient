/**
 * Represents the structure of an Achievement as received from the backend.
 */
export interface Achievement {
  id: number;
  userId: string;
  title: string;
  description: string;
  rating: number;
  dateAchieved: string; // YYYY-MM-DD
}

/**
 * Represents the structure of an Achievement when sending data to the backend for creation/update.
 * Note: 'id' is optional for creation, but might be present for updates.
 */
export interface AchievementRequest {
  id?: number; // Optional for creation, used for update
  title: string;
  description: string;
  rating: number;
  dateAchieved: string;
}

/**
 * Defines the props for the MessageDisplay component.
 */
export interface MessageProps {
  message: string | null;
  type: 'success' | 'error' | 'info' | null;
}
