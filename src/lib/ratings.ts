import type { UserRating, UserRatingsMap } from '@/types/tmdb.types';

const STORAGE_KEY = 'movie_ratings';

/**
 * Get all user ratings from localStorage
 */
export function getAllRatings(): UserRatingsMap {
    if (typeof window === 'undefined') {
        return {};
    }

    try {
        const stored = localStorage.getItem(STORAGE_KEY);
        return stored ? JSON.parse(stored) : {};
    } catch (error: unknown) {
        console.error('Error reading ratings from localStorage:', error);
        return {};
    }
}

/**
 * Get rating for a specific movie
 */
export function getRating(movieId: number): number | null {
    const ratings = getAllRatings();
    return ratings[movieId]?.rating ?? null;
}

/**
 * Save a rating for a movie
 */
export function saveRating(movieId: number, rating: number): void {
    if (typeof window === 'undefined') {
        return;
    }

    if (rating < 0 || rating > 5) {
        throw new Error('Rating must be between 0 and 5');
    }

    try {
        const ratings = getAllRatings();

        ratings[movieId] = {
            movieId,
            rating,
            timestamp: Date.now(),
        };

        localStorage.setItem(STORAGE_KEY, JSON.stringify(ratings));
    } catch (error: unknown) {
        console.error('Error saving rating to localStorage:', error);
        throw error;
    }
}

/**
 * Delete a rating for a movie
 */
export function deleteRating(movieId: number): void {
    if (typeof window === 'undefined') {
        return;
    }

    try {
        const ratings = getAllRatings();
        delete ratings[movieId];
        localStorage.setItem(STORAGE_KEY, JSON.stringify(ratings));
    } catch (error: unknown) {
        console.error('Error deleting rating from localStorage:', error);
        throw error;
    }
}

/**
 * Get all rated movies sorted by timestamp (most recent first)
 */
export function getRatedMovies(): UserRating[] {
    const ratings = getAllRatings();
    return Object.values(ratings).sort((a: UserRating, b: UserRating) => b.timestamp - a.timestamp);
}
