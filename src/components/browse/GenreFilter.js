import React, { useState } from 'react';
import styles from './GenreFilter.module.css';

const GenreFilter = ({ selectedGenres, onGenresChange }) => {
  const [showAll, setShowAll] = useState(false);

  const genres = [
    'Action', 'Adventure', 'Animation', 'Biography', 'Comedy', 'Crime',
    'Documentary', 'Drama', 'Family', 'Fantasy', 'History', 'Horror',
    'Music', 'Mystery', 'Romance', 'Sci-Fi', 'Sport', 'Thriller',
    'War', 'Western'
  ];

  const visibleGenres = showAll ? genres : genres.slice(0, 8);

  const handleGenreToggle = (genre) => {
    const updatedGenres = selectedGenres.includes(genre)
      ? selectedGenres.filter(g => g !== genre)
      : [...selectedGenres, genre];
    
    onGenresChange(updatedGenres);
  };

  const handleClearAll = () => {
    onGenresChange([]);
  };

  return (
    <div className={styles.genreFilter}>
      <div className={styles.filterHeader}>
        <h3 className={styles.filterTitle}>Genres</h3>
        {selectedGenres.length > 0 && (
          <button 
            className={styles.clearButton}
            onClick={handleClearAll}
          >
            Clear ({selectedGenres.length})
          </button>
        )}
      </div>
      
      <div className={styles.genreGrid}>
        {visibleGenres.map((genre) => (
          <label key={genre} className={styles.genreOption}>
            <input
              type="checkbox"
              checked={selectedGenres.includes(genre)}
              onChange={() => handleGenreToggle(genre)}
              className={styles.checkboxInput}
            />
            <div className={styles.checkboxCustom}>
              <span className={styles.genreLabel}>{genre}</span>
            </div>
          </label>
        ))}
      </div>

      {genres.length > 8 && (
        <button 
          className={styles.showMoreButton}
          onClick={() => setShowAll(!showAll)}
        >
          {showAll ? 'Show Less' : `Show More (${genres.length - 8} more)`}
        </button>
      )}
    </div>
  );
};

export default GenreFilter;
