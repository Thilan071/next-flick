import React from 'react';
import MovieCard from '../common/MovieCard';
import styles from './MovieGrid.module.css';

const MovieGrid = ({ movies }) => {
  if (!movies || movies.length === 0) {
    return (
      <div className={styles.emptyState}>
        <div className={styles.emptyStateContent}>
          <div className={styles.emptyStateIcon}>
            <svg width="64" height="64" viewBox="0 0 24 24" fill="currentColor">
              <path d="M18 3v2h-2V3H8v2H6V3H4v18h2v-2h2v2h8v-2h2v2h2V3h-2zM8 17H6v-2h2v2zm0-4H6v-2h2v2zm0-4H6V7h2v2zm10 8h-2v-2h2v2zm0-4h-2v-2h2v2zm0-4h-2V7h2v2z"/>
            </svg>
          </div>
          <h3 className={styles.emptyStateTitle}>No Results Found</h3>
          <p className={styles.emptyStateMessage}>
            Try adjusting your filters to see more movies and TV shows.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.movieGrid}>
      <div className={styles.gridContainer}>
        {movies.map((movie) => (
          <MovieCard
            key={movie.id}
            movie={movie}
            size="medium"
          />
        ))}
      </div>
    </div>
  );
};

export default MovieGrid;
