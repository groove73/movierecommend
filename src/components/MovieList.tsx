'use client';

import type { Movie } from '@/types/tmdb.types';
import MovieCard from './MovieCard';

interface MovieListProps {
    title: string;
    movies: Movie[];
    onMovieClick: (movie: Movie) => void;
}

const MovieList = ({ title, movies, onMovieClick }: MovieListProps) => {
    // Limit to 5 movies as per requirements
    const displayMovies = movies.slice(0, 5);

    return (
        <section className="mb-8 md:mb-12">
            <h2 className="text-xl sm:text-2xl font-bold mb-4 md:mb-6 text-gray-900 dark:text-gray-100 px-2 sm:px-0">
                {title}
            </h2>

            {/* Desktop: Grid layout with 5 columns */}
            <div className="hidden lg:grid lg:grid-cols-5 gap-4 xl:gap-6">
                {displayMovies.map((movie) => (
                    <MovieCard
                        key={movie.id}
                        movie={movie}
                        onClick={() => onMovieClick(movie)}
                    />
                ))}
            </div>

            {/* Tablet: Grid layout with 3 columns */}
            <div className="hidden sm:grid lg:hidden sm:grid-cols-3 gap-4">
                {displayMovies.map((movie) => (
                    <MovieCard
                        key={movie.id}
                        movie={movie}
                        onClick={() => onMovieClick(movie)}
                    />
                ))}
            </div>

            {/* Mobile: Grid layout with 2 columns */}
            <div className="grid sm:hidden grid-cols-2 gap-3 px-2">
                {displayMovies.map((movie) => (
                    <MovieCard
                        key={movie.id}
                        movie={movie}
                        onClick={() => onMovieClick(movie)}
                    />
                ))}
            </div>

            {displayMovies.length === 0 && (
                <p className="text-gray-500 dark:text-gray-400 text-center py-8">
                    영화를 찾을 수 없습니다.
                </p>
            )}
        </section>
    );
};

export default MovieList;
