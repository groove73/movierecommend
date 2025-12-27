'use client';

import { useState, useEffect } from 'react';
import { saveRating, getRating } from '@/lib/ratings';

interface StarRatingProps {
    movieId: number;
    initialRating?: number;
    size?: 'sm' | 'md' | 'lg';
    readonly?: boolean;
    onRatingChange?: (rating: number) => void;
}

const StarRating = ({
    movieId,
    initialRating = 0,
    size = 'md',
    readonly = false,
    onRatingChange
}: StarRatingProps) => {
    const [rating, setRating] = useState(initialRating);
    const [hoverRating, setHoverRating] = useState(0);

    useEffect(() => {
        // Load saved rating from localStorage
        const savedRating = getRating(movieId);
        if (savedRating !== null) {
            setRating(savedRating);
        }
    }, [movieId]);

    const handleClick = (value: number) => {
        if (readonly) return;

        setRating(value);
        saveRating(movieId, value);
        onRatingChange?.(value);
    };

    const handleMouseEnter = (value: number) => {
        if (readonly) return;
        setHoverRating(value);
    };

    const handleMouseLeave = () => {
        if (readonly) return;
        setHoverRating(0);
    };

    const sizeClasses = {
        sm: 'w-4 h-4',
        md: 'w-6 h-6',
        lg: 'w-8 h-8',
    };

    const displayRating = hoverRating || rating;

    return (
        <div className="flex items-center gap-1">
            {[1, 2, 3, 4, 5].map((value) => (
                <button
                    key={value}
                    type="button"
                    onClick={() => handleClick(value)}
                    onMouseEnter={() => handleMouseEnter(value)}
                    onMouseLeave={handleMouseLeave}
                    disabled={readonly}
                    className={`${sizeClasses[size]} transition-all ${readonly ? 'cursor-default' : 'cursor-pointer hover:scale-110'
                        }`}
                    aria-label={`Rate ${value} stars`}
                >
                    <svg
                        className={`w-full h-full transition-colors ${value <= displayRating
                                ? 'fill-yellow-400 text-yellow-400'
                                : 'fill-gray-300 text-gray-300 dark:fill-gray-600 dark:text-gray-600'
                            }`}
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth="1"
                    >
                        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                    </svg>
                </button>
            ))}
            {!readonly && rating > 0 && (
                <span className="ml-2 text-sm text-gray-600 dark:text-gray-400">
                    {rating}/5
                </span>
            )}
        </div>
    );
};

export default StarRating;
