import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import BrowsePageLayout from '../components/browse/BrowsePageLayout';
import FilterSidebar from '../components/browse/FilterSidebar';
import MovieGrid from '../components/browse/MovieGrid';
import SortOptions from '../components/browse/SortOptions';
import styles from './BrowsePage.module.css';

const BrowsePage = ({ type }) => {
  const { genre, country } = useParams();
  
  const [filters, setFilters] = useState({
    type: type || 'movies',
    genres: genre ? [genre] : [],
    countries: country ? [country] : [],
    yearRange: [1900, 2024],
    scoreRange: [0, 10]
  });
  
  const [sortBy, setSortBy] = useState('popularity');
  
  // Mock movie data for grid
  const mockMovies = [
    {
      id: 1,
      title: "The Dark Knight",
      posterUrl: "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
      rating: 9.0,
      year: 2008,
      type: 'movie',
      genres: ['Action', 'Crime', 'Drama'],
      countries: ['USA']
    },
    {
      id: 2,
      title: "Breaking Bad",
      posterUrl: "https://image.tmdb.org/t/p/w500/ggFHVNu6YYI5L9pCfOacjizRGt.jpg",
      rating: 9.5,
      year: 2008,
      type: 'tv',
      genres: ['Crime', 'Drama', 'Thriller'],
      countries: ['USA']
    },
    {
      id: 3,
      title: "Inception",
      posterUrl: "https://image.tmdb.org/t/p/w500/9gk7adHYeDvHkCSEqAvQNLV5Uge.jpg",
      rating: 8.8,
      year: 2010,
      type: 'movie',
      genres: ['Action', 'Sci-Fi', 'Thriller'],
      countries: ['USA', 'UK']
    },
    {
      id: 4,
      title: "Parasite",
      posterUrl: "https://image.tmdb.org/t/p/w500/7IiTTgloJzvGI1TAYymCfbfl3vT.jpg",
      rating: 8.6,
      year: 2019,
      type: 'movie',
      genres: ['Comedy', 'Drama', 'Thriller'],
      countries: ['South Korea']
    },
    {
      id: 5,
      title: "Spirited Away",
      posterUrl: "https://image.tmdb.org/t/p/w500/39wmItIWsg5sZMyRUHLkWBcuVCM.jpg",
      rating: 9.2,
      year: 2001,
      type: 'movie',
      genres: ['Animation', 'Adventure', 'Family'],
      countries: ['Japan']
    },
    {
      id: 6,
      title: "Money Heist",
      posterUrl: "https://image.tmdb.org/t/p/w500/reEMJA1uzscCbkpeRJeTT2bjqUp.jpg",
      rating: 8.3,
      year: 2017,
      type: 'tv',
      genres: ['Action', 'Crime', 'Mystery'],
      countries: ['Spain']
    },
    {
      id: 7,
      title: "Amélie",
      posterUrl: "https://image.tmdb.org/t/p/w500/nSxDa3M9aMvGVLoItzWTepQ5h5d.jpg",
      rating: 8.3,
      year: 2001,
      type: 'movie',
      genres: ['Comedy', 'Romance'],
      countries: ['France']
    },
    {
      id: 8,
      title: "The Crown",
      posterUrl: "https://image.tmdb.org/t/p/w500/1M876KPjulVwppEpldhdc8V4o68.jpg",
      rating: 8.7,
      year: 2016,
      type: 'tv',
      genres: ['Biography', 'Drama', 'History'],
      countries: ['UK']
    }
  ];

  // Filter movies based on current filters
  const filteredMovies = mockMovies.filter(movie => {
    const typeMatch = filters.type === 'movies' ? movie.type === 'movie' : 
                     filters.type === 'tv' ? movie.type === 'tv' : true;
    
    const genreMatch = filters.genres.length === 0 || 
                      filters.genres.some(genre => movie.genres.includes(genre));
    
    const countryMatch = filters.countries.length === 0 || 
                        filters.countries.some(country => movie.countries.includes(country));
    
    const yearMatch = movie.year >= filters.yearRange[0] && movie.year <= filters.yearRange[1];
    const scoreMatch = movie.rating >= filters.scoreRange[0] && movie.rating <= filters.scoreRange[1];

    return typeMatch && genreMatch && countryMatch && yearMatch && scoreMatch;
  });

  // Sort movies
  const sortedMovies = [...filteredMovies].sort((a, b) => {
    switch (sortBy) {
      case 'title':
        return a.title.localeCompare(b.title);
      case 'year':
        return b.year - a.year;
      case 'rating':
        return b.rating - a.rating;
      case 'popularity':
      default:
        return b.rating - a.rating; // Mock popularity with rating
    }
  });

  const handleFilterChange = (newFilters) => {
    setFilters(prevFilters => ({ ...prevFilters, ...newFilters }));
  };

  const getPageTitle = () => {
    if (type === 'genres') return 'Browse by Genre';
    if (type === 'countries') return 'Browse by Country';
    if (type === 'movies') return 'Movies';
    if (type === 'tv') return 'TV Shows';
    return 'Browse Movies & TV Shows';
  };

  return (
    <div className={styles.browsePage}>
      <BrowsePageLayout
        sidebar={
          <FilterSidebar
            filters={filters}
            onFilterChange={handleFilterChange}
            type={type}
          />
        }
        content={
          <div className={styles.contentArea}>
            <div className={styles.contentHeader}>
              <h1 className={styles.pageTitle}>{getPageTitle()}</h1>
              <div className={styles.resultsSummary}>
                Showing {sortedMovies.length} results
              </div>
            </div>
            
            <div className={styles.sortSection}>
              <SortOptions
                sortBy={sortBy}
                onSortChange={setSortBy}
              />
            </div>
            
            <MovieGrid movies={sortedMovies} />
          </div>
        }
      />
    </div>
  );
};

export default BrowsePage;
