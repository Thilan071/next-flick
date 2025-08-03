import React from 'react';
import styles from './SortOptions.module.css';

const SortOptions = ({ sortBy, onSortChange }) => {
  const sortOptions = [
    { id: 'popularity', label: 'Most Popular' },
    { id: 'rating', label: 'Highest Rated' },
    { id: 'year', label: 'Newest First' },
    { id: 'title', label: 'A-Z' }
  ];

  return (
    <div className={styles.sortOptions}>
      <div className={styles.sortLabel}>Sort by:</div>
      
      <select
        value={sortBy}
        onChange={(e) => onSortChange(e.target.value)}
        className={styles.sortSelect}
      >
        {sortOptions.map((option) => (
          <option key={option.id} value={option.id}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
};

export default SortOptions;
