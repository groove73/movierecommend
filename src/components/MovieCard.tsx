'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import type { Movie } from '@/types/tmdb.types';
import { getPosterUrl } from '@/lib/tmdb';
import { getRating } from '@/lib/ratings';
import StarRating from './StarRating';

interface MovieCardProps {
    movie: Movie;
    onClick?: () => void;
}

const MovieCard = ({ movie, onClick }: MovieCardProps) => {
    const [userRating, setUserRating] = useState<number | null>(null);

    useEffect(() => {
        setUserRating(getRating(movie.id));
    }, [movie.id]);

    const posterUrl = getPosterUrl(movie.poster_path, 'w342');

    return (
        <div
            onClick={onClick}
            className="group relative flex-shrink-0 w-64 cursor-pointer transition-transform hover:scale-105"
        >
            <div className="relative aspect-[2/3] overflow-hidden rounded-lg bg-gray-200 dark:bg-gray-800">
                <Image
                    src={posterUrl}
                    alt={movie.title}
                    fill
                    sizes="256px"
                    className="object-cover transition-opacity group-hover:opacity-80"
                    onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.src = '/placeholder-movie.png';
                    }}
                />

                {/* TMDB Rating Badge */}
                <div className="absolute top-2 right-2 bg-black/70 backdrop-blur-sm px-2 py-1 rounded-md">
                    <div className="flex items-center gap-1">
                        <svg
                            className="w-4 h-4 fill-yellow-400"
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 24 24"
                        >
                            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                        </svg>
                        <span className="text-sm font-semibold text-white">
                            {movie.vote_average.toFixed(1)}
                        </span>
                    </div>
                </div>

                {/* User Rating Badge */}
                {userRating !== null && (
                    <div className="absolute top-2 left-2 bg-blue-600/90 backdrop-blur-sm px-2 py-1 rounded-md">
                        <div className="flex items-center gap-1">
                            <svg
                                className="w-4 h-4 fill-white"
                                xmlns="http://www.w3.org/2000/svg"
                                viewBox="0 0 24 24"
                            >
                                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                            </svg>
                            <span className="text-sm font-semibold text-white">
                                {userRating}
                            </span>
                        </div>
                    </div>
                )}
            </div>

            {/* Movie Info */}
            <div className="mt-3 space-y-1">
                <h3 className="font-semibold text-sm line-clamp-2 text-gray-900 dark:text-gray-100">
                    {movie.title}
                </h3>
                <p className="text-xs text-gray-600 dark:text-gray-400">
                    {movie.release_date ? new Date(movie.release_date).getFullYear() : 'N/A'}
                </p>
            </div>
        </div>
    );
};

export default MovieCard;
