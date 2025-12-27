// TMDB API Response Types

export interface Movie {
    id: number;
    title: string;
    original_title: string;
    overview: string;
    poster_path: string | null;
    backdrop_path: string | null;
    release_date: string;
    vote_average: number;
    vote_count: number;
    popularity: number;
    adult: boolean;
    genre_ids: number[];
    original_language: string;
    video: boolean;
}

export interface MovieDetails extends Movie {
    budget: number;
    revenue: number;
    runtime: number | null;
    status: string;
    tagline: string | null;
    genres: Genre[];
    production_companies: ProductionCompany[];
    production_countries: ProductionCountry[];
    spoken_languages: SpokenLanguage[];
}

export interface Genre {
    id: number;
    name: string;
}

export interface ProductionCompany {
    id: number;
    name: string;
    logo_path: string | null;
    origin_country: string;
}

export interface ProductionCountry {
    iso_3166_1: string;
    name: string;
}

export interface SpokenLanguage {
    english_name: string;
    iso_639_1: string;
    name: string;
}

export interface MovieListResponse {
    page: number;
    results: Movie[];
    total_pages: number;
    total_results: number;
}

export interface SearchResponse extends MovieListResponse {
    // Same structure as MovieListResponse
}

export interface Keyword {
    id: number;
    name: string;
}

export interface KeywordListResponse {
    id: number;
    keywords: Keyword[];
}

// User Rating Type (for localStorage)
export interface UserRating {
    movieId: number;
    rating: number;
    timestamp: number;
}

export interface UserRatingsMap {
    [movieId: number]: UserRating;
}
