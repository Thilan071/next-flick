import React from 'react';
import styles from './TypeFilter.module.css';

const TypeFilter = ({ selectedType, onTypeChange }) => {
  const types = [
    { id: 'all', label: 'All', icon: '🎬📺' },
    { id: 'movies', label: 'Movies', icon: '🎬' },
    { id: 'tv', label: 'TV Shows', icon: '📺' }
  ];

  return (
    <div className={styles.typeFilter}>
      <h3 className={styles.filterTitle}>Content Type</h3>
      
      <div className={styles.typeOptions}>
        {types.map((type) => (
          <label key={type.id} className={styles.typeOption}>
            <input
              type="radio"
              name="contentType"
              value={type.id}
              checked={selectedType === type.id}
              onChange={(e) => onTypeChange(e.target.value)}
              className={styles.radioInput}
            />
            <div className={styles.radioCustom}>
              <span className={styles.typeIcon}>{type.icon}</span>
              <span className={styles.typeLabel}>{type.label}</span>
            </div>
          </label>
        ))}
      </div>
    </div>
  );
};

export default TypeFilter;
