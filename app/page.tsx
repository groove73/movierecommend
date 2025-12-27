'use client';

import { useState, useEffect } from 'react';
import type { Movie } from '@/types/tmdb.types';
import {
  getPopularMovies,
  getTopRatedMovies,
  getUpcomingMovies,
  searchMovies
} from '@/lib/tmdb';
import SearchBar from '@/components/SearchBar';
import MovieList from '@/components/MovieList';
import MovieDetailModal from '@/components/MovieDetailModal';

const HomePage = () => {
  const [popularMovies, setPopularMovies] = useState<Movie[]>([]);
  const [topRatedMovies, setTopRatedMovies] = useState<Movie[]>([]);
  const [upcomingMovies, setUpcomingMovies] = useState<Movie[]>([]);
  const [searchResults, setSearchResults] = useState<Movie[]>([]);
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  // Load initial movie lists
  useEffect(() => {
    const loadMovies = async () => {
      try {
        setLoading(true);
        const [popular, topRated, upcoming] = await Promise.all([
          getPopularMovies(),
          getTopRatedMovies(),
          getUpcomingMovies(),
        ]);

        setPopularMovies(popular.results);
        setTopRatedMovies(topRated.results);
        setUpcomingMovies(upcoming.results);
      } catch (error) {
        console.error('Failed to load movies:', error);
      } finally {
        setLoading(false);
      }
    };

    loadMovies();
  }, []);

  const handleSearch = async (query: string) => {
    try {
      setLoading(true);
      setSearchQuery(query);
      const results = await searchMovies(query);
      setSearchResults(results.results);
    } catch (error) {
      console.error('Search failed:', error);
      setSearchResults([]);
    } finally {
      setLoading(false);
    }
  };

  const handleMovieClick = (movie: Movie) => {
    setSelectedMovie(movie);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setTimeout(() => setSelectedMovie(null), 300);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-black">
      {/* Header */}
      <header className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border-b border-gray-200 dark:border-gray-800 sticky top-0 z-40">
        <div className="container mx-auto px-3 sm:px-4 py-4 sm:py-6">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            🎬 나만의 영화 아카이브
          </h1>
          <p className="text-center text-sm sm:text-base text-gray-600 dark:text-gray-400 mt-1 sm:mt-2">
            영화를 검색하고 평점을 매겨보세요
          </p>
        </div>
      </header>

      <main className="container mx-auto px-0 sm:px-4 py-6 sm:py-8 md:py-12">
        {/* Search Bar */}
        <SearchBar onSearch={handleSearch} />

        {/* Loading State */}
        {loading && (
          <div className="flex justify-center items-center py-20">
            <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-blue-600"></div>
          </div>
        )}

        {/* Search Results */}
        {!loading && searchQuery && (
          <div className="mb-8 md:mb-12 px-2 sm:px-0">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 sm:gap-0 mb-4 md:mb-6">
              <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900 dark:text-gray-100">
                "{searchQuery}" 검색 결과
              </h2>
              <button
                onClick={() => {
                  setSearchQuery('');
                  setSearchResults([]);
                }}
                className="text-sm text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 font-medium min-h-[44px] flex items-center"
              >
                검색 결과 지우기
              </button>
            </div>

            {searchResults.length > 0 ? (
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-4 md:gap-6">
                {searchResults.slice(0, 10).map((movie) => (
                  <div key={movie.id} onClick={() => handleMovieClick(movie)}>
                    <div className="cursor-pointer transition-transform hover:scale-105">
                      <div className="relative aspect-[2/3] overflow-hidden rounded-lg bg-gray-200 dark:bg-gray-800">
                        <img
                          src={`https://image.tmdb.org/t/p/w342${movie.poster_path}`}
                          alt={movie.title}
                          className="w-full h-full object-cover"
                          onError={(e) => {
                            const target = e.target as HTMLImageElement;
                            target.src = '/placeholder-movie.png';
                          }}
                        />
                      </div>
                      <h3 className="mt-2 text-sm font-semibold line-clamp-2 text-gray-900 dark:text-gray-100">
                        {movie.title}
                      </h3>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-center text-gray-500 dark:text-gray-400 py-12">
                검색 결과가 없습니다.
              </p>
            )}
          </div>
        )}

        {/* Movie Lists */}
        {!loading && !searchQuery && (
          <>
            <MovieList
              title="🔥 인기 영화"
              movies={popularMovies}
              onMovieClick={handleMovieClick}
            />

            <MovieList
              title="⭐ 최고 평점 영화"
              movies={topRatedMovies}
              onMovieClick={handleMovieClick}
            />

            <MovieList
              title="🎉 개봉 예정 영화"
              movies={upcomingMovies}
              onMovieClick={handleMovieClick}
            />
          </>
        )}
      </main>

      {/* Movie Detail Modal */}
      {selectedMovie && (
        <MovieDetailModal
          movie={selectedMovie}
          isOpen={isModalOpen}
          onClose={handleCloseModal}
        />
      )}

      {/* Footer */}
      <footer className="bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800 mt-20">
        <div className="container mx-auto px-4 py-8 text-center text-gray-600 dark:text-gray-400">
          <p>Powered by TMDB API</p>
        </div>
      </footer>
    </div>
  );
};

export default HomePage;
