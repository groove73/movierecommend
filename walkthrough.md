# Movie Recommendation App Walkthrough

## Overview
The **Movie Recommendation App** is a Next.js application that helps users discover movies using the TMDB API. It features a modern, responsive UI built with Tailwind CSS.

## Key Features

### 1. Movie Lists
The homepage displays curated lists of movies:
- **Popular Movies**: Trending movies right now.
- **Top Rated Movies**: Critically acclaimed films.
- **Upcoming Movies**: Movies coming soon to theaters.

### 2. Search Functionality
- Users can search for movies by title.
- Real-time results are displayed as the user types (or upon submission).

### 3. Movie Details & Ratings
- Click on any movie to open a **Detail Modal**.
- View high-resolution posters, backdrops, plot summaries, genres, and release dates.
- **Star Rating**: View TMDB ratings and set your own personal rating (stored locally).

## Tech Stack
- **Framework**: Next.js (App Router)
- **Styling**: Tailwind CSS
- **API**: The Movie Database (TMDB) API
- **Icons**: Custom SVG Icons
- **Language**: TypeScript

## Getting Started

1.  **Clone the repository**.
2.  **Install dependencies**:
    ```bash
    npm install
    ```
3.  **Set up environment variables**:
    Create a `.env.local` file with your TMDB API token:
    ```env
    NEXT_PUBLIC_TMDB_API_TOKEN=your_api_token_here
    ```
4.  **Run the development server**:
    ```bash
    npm run dev
    ```
5.  Open [http://localhost:3000](http://localhost:3000) in your browser.
