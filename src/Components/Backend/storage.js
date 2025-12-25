// storage.js

const STORAGE_KEY = "pokemon_quiz_state_v1";

/**
 * Load game state from localStorage.
 * @returns {object|null} Parsed state or null if none exists
 */
export const loadGameState = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch (error) {
    console.error("Failed to load game state:", error);
    return null;
  }
};

/**
 * Save game state to localStorage.
 * @param {object} state - Serializable game state
 */
export const saveGameState = (state) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (error) {
    console.error("Failed to save game state:", error);
  }
};

/**
 * Clear game state from localStorage.
 */
export const clearGameState = () => {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    console.error("Failed to clear game state:", error);
  }
};
