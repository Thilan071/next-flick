import React from 'react';
import styles from './YearFilter.module.css';

const YearFilter = ({ yearRange, onYearRangeChange }) => {
  const currentYear = new Date().getFullYear();
  const minYear = 1900;
  const maxYear = currentYear;

  const handleMinChange = (value) => {
    const newMin = parseInt(value);
    if (newMin <= yearRange[1]) {
      onYearRangeChange([newMin, yearRange[1]]);
    }
  };

  const handleMaxChange = (value) => {
    const newMax = parseInt(value);
    if (newMax >= yearRange[0]) {
      onYearRangeChange([yearRange[0], newMax]);
    }
  };

  return (
    <div className={styles.yearFilter}>
      <h3 className={styles.filterTitle}>Release Year</h3>
      
      <div className={styles.rangeContainer}>
        <div className={styles.rangeInputs}>
          <div className={styles.inputGroup}>
            <label className={styles.inputLabel}>From</label>
            <input
              type="range"
              min={minYear}
              max={maxYear}
              value={yearRange[0]}
              onChange={(e) => handleMinChange(e.target.value)}
              className={styles.rangeSlider}
            />
            <input
              type="number"
              min={minYear}
              max={maxYear}
              value={yearRange[0]}
              onChange={(e) => handleMinChange(e.target.value)}
              className={styles.numberInput}
            />
          </div>
          
          <div className={styles.inputGroup}>
            <label className={styles.inputLabel}>To</label>
            <input
              type="range"
              min={minYear}
              max={maxYear}
              value={yearRange[1]}
              onChange={(e) => handleMaxChange(e.target.value)}
              className={styles.rangeSlider}
            />
            <input
              type="number"
              min={minYear}
              max={maxYear}
              value={yearRange[1]}
              onChange={(e) => handleMaxChange(e.target.value)}
              className={styles.numberInput}
            />
          </div>
        </div>
        
        <div className={styles.rangeDisplay}>
          <span className={styles.rangeValue}>{yearRange[0]} - {yearRange[1]}</span>
        </div>
      </div>
    </div>
  );
};

export default YearFilter;
