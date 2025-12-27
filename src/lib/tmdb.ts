import type { Movie, MovieDetails, MovieListResponse, SearchResponse } from '@/types/tmdb.types';

const TMDB_API_TOKEN = process.env.NEXT_PUBLIC_TMDB_API_TOKEN;
const TMDB_BASE_URL = process.env.NEXT_PUBLIC_TMDB_BASE_URL || 'https://api.themoviedb.org/3';
const TMDB_IMAGE_BASE_URL = process.env.NEXT_PUBLIC_TMDB_IMAGE_BASE_URL || 'https://image.tmdb.org/t/p';

const headers = {
    'Authorization': `Bearer ${TMDB_API_TOKEN}`,
    'Content-Type': 'application/json',
};

/**
 * Search for movies by title
 */
export async function searchMovies(query: string, page: number = 1): Promise<SearchResponse> {
    const url = `${TMDB_BASE_URL}/search/movie?query=${encodeURIComponent(query)}&page=${page}&language=ko-KR`;

    const response = await fetch(url, { headers });

    if (!response.ok) {
        throw new Error(`Failed to search movies: ${response.statusText}`);
    }

    return response.json();
}

/**
 * Get movie details by ID
 */
export async function getMovieDetails(movieId: number): Promise<MovieDetails> {
    const url = `${TMDB_BASE_URL}/movie/${movieId}?language=ko-KR`;

    const response = await fetch(url, { headers });

    if (!response.ok) {
        throw new Error(`Failed to get movie details: ${response.statusText}`);
    }

    return response.json();
}

/**
 * Get popular movies
 */
export async function getPopularMovies(page: number = 1): Promise<MovieListResponse> {
    const url = `${TMDB_BASE_URL}/movie/popular?page=${page}&language=ko-KR`;

    const response = await fetch(url, { headers });

    if (!response.ok) {
        throw new Error(`Failed to get popular movies: ${response.statusText}`);
    }

    return response.json();
}

/**
 * Get top rated movies
 */
export async function getTopRatedMovies(page: number = 1): Promise<MovieListResponse> {
    const url = `${TMDB_BASE_URL}/movie/top_rated?page=${page}&language=ko-KR`;

    const response = await fetch(url, { headers });

    if (!response.ok) {
        throw new Error(`Failed to get top rated movies: ${response.statusText}`);
    }

    return response.json();
}

/**
 * Get upcoming movies
 */
export async function getUpcomingMovies(page: number = 1): Promise<MovieListResponse> {
    const url = `${TMDB_BASE_URL}/movie/upcoming?page=${page}&language=ko-KR`;

    const response = await fetch(url, { headers });

    if (!response.ok) {
        throw new Error(`Failed to get upcoming movies: ${response.statusText}`);
    }

    return response.json();
}

/**
 * Search for keywords
 */
export async function searchKeywords(query: string): Promise<{ results: Array<{ id: number; name: string }> }> {
    const url = `${TMDB_BASE_URL}/search/keyword?query=${encodeURIComponent(query)}`;

    const response = await fetch(url, { headers });

    if (!response.ok) {
        throw new Error(`Failed to search keywords: ${response.statusText}`);
    }

    return response.json();
}

/**
 * Get movies by keyword ID
 */
export async function getMoviesByKeyword(keywordId: number, page: number = 1): Promise<MovieListResponse> {
    const url = `${TMDB_BASE_URL}/keyword/${keywordId}/movies?page=${page}&language=ko-KR`;

    const response = await fetch(url, { headers });

    if (!response.ok) {
        throw new Error(`Failed to get movies by keyword: ${response.statusText}`);
    }

    return response.json();
}

/**
 * Get poster image URL
 */
export function getPosterUrl(posterPath: string | null, size: 'w92' | 'w154' | 'w185' | 'w342' | 'w500' | 'w780' | 'original' = 'w500'): string {
    if (!posterPath) {
        return '/placeholder-movie.png'; // We'll create a placeholder
    }
    return `${TMDB_IMAGE_BASE_URL}/${size}${posterPath}`;
}

/**
 * Get backdrop image URL
 */
export function getBackdropUrl(backdropPath: string | null, size: 'w300' | 'w780' | 'w1280' | 'original' = 'w1280'): string {
    if (!backdropPath) {
        return '/placeholder-backdrop.png';
    }
    return `${TMDB_IMAGE_BASE_URL}/${size}${backdropPath}`;
}
