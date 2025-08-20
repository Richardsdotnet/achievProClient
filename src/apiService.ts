// --- TYPE DEFINITIONS ---
export interface Achievement {
  id: number;
  title: string;
  description: string;
  rating: number;
  dateAchieved: string;
}

export type AchievementRequest = Omit<Achievement, 'id'>;


// Use the environment variable for the API URL if it exists, otherwise use the Render URL.
// For Vite, environment variables are accessed via `import.meta.env` and must be prefixed with VITE_
const API_BASE_URL = import.meta.env.VITE_API_URL || 'https://achievepro-server.onrender.com/api/achievements';

/**
 * A service object for interacting with the AchievePro backend API.
 */
export const apiService = {
  /**
   * Fetches all achievements for the current user.
   * @param launchParams - The VK launch parameters for authentication.
   * @returns A promise that resolves to an array of achievements.
   */
  async getAllAchievements(launchParams: string): Promise<Achievement[]> {
    const response = await fetch(`${API_BASE_URL}/all`, {
      headers: { 'X-VK-Launch-Params': launchParams }
    });
    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Failed to fetch achievements: ${errorText}`);
    }
    return response.json();
  },

  /**
   * Creates a new achievement.
   * @param data - The data for the new achievement.
   * @param launchParams - The VK launch parameters for authentication.
   * @returns A promise that resolves to the newly created achievement.
   */
  async createAchievement(data: AchievementRequest, launchParams: string): Promise<Achievement> {
    const response = await fetch(`${API_BASE_URL}/create`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'X-VK-Launch-Params': launchParams },
      body: JSON.stringify(data),
    });
    if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`Failed to create achievement: ${errorText}`);
    }
    return response.json();
  },

  /**
   * Updates an existing achievement.
   * @param id - The ID of the achievement to update.
   * @param data - The updated achievement data.
   * @param launchParams - The VK launch parameters for authentication.
   * @returns A promise that resolves to the updated achievement.
   */
  async updateAchievement(id: number, data: AchievementRequest, launchParams: string): Promise<Achievement> {
    const response = await fetch(`${API_BASE_URL}/update/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json', 'X-VK-Launch-Params': launchParams },
      body: JSON.stringify(data),
    });
    if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`Failed to update achievement: ${errorText}`);
    }
    return response.json();
  },

  /**
   * Deletes an achievement.
   * @param id - The ID of the achievement to delete.
   * @param launchParams - The VK launch parameters for authentication.
   * @returns A promise that resolves when the deletion is complete.
   */
  async deleteAchievement(id: number, launchParams: string): Promise<void> {
    const response = await fetch(`${API_BASE_URL}/delete/${id}`, {
      method: 'DELETE',
      headers: { 'X-VK-Launch-Params': launchParams }
    });
    // A 204 No Content response is also a success
    if (!response.ok && response.status !== 204) {
        const errorText = await response.text();
        throw new Error(`Failed to delete achievement: ${errorText}`);
    }
  }
};
