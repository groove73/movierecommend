'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import type { Movie, MovieDetails } from '@/types/tmdb.types';
import { getPosterUrl, getBackdropUrl, getMovieDetails } from '@/lib/tmdb';
import StarRating from './StarRating';

interface MovieDetailModalProps {
    movie: Movie;
    isOpen: boolean;
    onClose: () => void;
}

const MovieDetailModal = ({ movie, isOpen, onClose }: MovieDetailModalProps) => {
    const [movieDetails, setMovieDetails] = useState<MovieDetails | null>(null);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (isOpen && movie) {
            setLoading(true);
            getMovieDetails(movie.id)
                .then(setMovieDetails)
                .catch((error: unknown) => {
                    console.error('Failed to load movie details:', error);
                    // Fallback to basic movie data
                    setMovieDetails(null);
                })
                .finally(() => setLoading(false));
        }
    }, [isOpen, movie]);

    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [isOpen]);

    if (!isOpen) return null;

    const details = movieDetails || movie;
    const posterUrl = getPosterUrl(movie.poster_path, 'w500');
    const backdropUrl = getBackdropUrl(movie.backdrop_path, 'w1280');

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
            onClick={onClose}
        >
            <div
                className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-white dark:bg-gray-900 rounded-2xl shadow-2xl"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Close Button */}
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 z-10 w-10 h-10 flex items-center justify-center rounded-full bg-black/50 hover:bg-black/70 text-white transition-colors"
                    aria-label="Close modal"
                >
                    <svg
                        className="w-6 h-6"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M6 18L18 6M6 6l12 12"
                        />
                    </svg>
                </button>

                {/* Backdrop Image */}
                {movie.backdrop_path && (
                    <div className="relative w-full h-64 md:h-96 overflow-hidden rounded-t-2xl">
                        <Image
                            src={backdropUrl}
                            alt={movie.title}
                            fill
                            className="object-cover"
                            priority
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-white dark:from-gray-900 to-transparent" />
                    </div>
                )}

                {/* Content */}
                <div className="p-8">
                    <div className="flex flex-col md:flex-row gap-8">
                        {/* Poster */}
                        <div className="flex-shrink-0">
                            <div className="relative w-48 aspect-[2/3] rounded-lg overflow-hidden shadow-lg">
                                <Image
                                    src={posterUrl}
                                    alt={movie.title}
                                    fill
                                    className="object-cover"
                                />
                            </div>
                        </div>

                        {/* Details */}
                        <div className="flex-1 space-y-6">
                            <div>
                                <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-2">
                                    {movie.title}
                                </h2>
                                {movie.original_title !== movie.title && (
                                    <p className="text-lg text-gray-600 dark:text-gray-400 italic">
                                        {movie.original_title}
                                    </p>
                                )}
                            </div>

                            {/* Tagline */}
                            {movieDetails?.tagline && (
                                <p className="text-lg italic text-gray-700 dark:text-gray-300">
                                    "{movieDetails.tagline}"
                                </p>
                            )}

                            {/* Metadata */}
                            <div className="flex flex-wrap gap-4 text-sm text-gray-600 dark:text-gray-400">
                                {movie.release_date && (
                                    <div className="flex items-center gap-2">
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                        </svg>
                                        <span>{new Date(movie.release_date).toLocaleDateString('ko-KR')}</span>
                                    </div>
                                )}

                                {movieDetails?.runtime && (
                                    <div className="flex items-center gap-2">
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                        </svg>
                                        <span>{movieDetails.runtime}분</span>
                                    </div>
                                )}
                            </div>

                            {/* Genres */}
                            {movieDetails?.genres && movieDetails.genres.length > 0 && (
                                <div className="flex flex-wrap gap-2">
                                    {movieDetails.genres.map((genre: { id: number; name: string }) => (
                                        <span
                                            key={genre.id}
                                            className="px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded-full text-sm font-medium"
                                        >
                                            {genre.name}
                                        </span>
                                    ))}
                                </div>
                            )}

                            {/* Ratings */}
                            <div className="space-y-3">
                                <div className="flex items-center gap-3">
                                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                                        TMDB 평점:
                                    </span>
                                    <div className="flex items-center gap-2">
                                        <svg className="w-5 h-5 fill-yellow-400" viewBox="0 0 24 24">
                                            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                                        </svg>
                                        <span className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                                            {movie.vote_average.toFixed(1)}/10
                                        </span>
                                        <span className="text-sm text-gray-500 dark:text-gray-400">
                                            ({movie.vote_count.toLocaleString()} votes)
                                        </span>
                                    </div>
                                </div>

                                <div>
                                    <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                        내 평점:
                                    </p>
                                    <StarRating movieId={movie.id} size="lg" />
                                </div>
                            </div>

                            {/* Overview */}
                            <div>
                                <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-3">
                                    줄거리
                                </h3>
                                <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                                    {movie.overview || '줄거리 정보가 없습니다.'}
                                </p>
                            </div>

                            {loading && (
                                <div className="flex justify-center py-4">
                                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default MovieDetailModal;
