import React from 'react';
import styles from './ScoreFilter.module.css';

const ScoreFilter = ({ scoreRange, onScoreRangeChange }) => {
  const minScore = 0;
  const maxScore = 10;

  const handleMinChange = (value) => {
    const newMin = parseFloat(value);
    if (newMin <= scoreRange[1]) {
      onScoreRangeChange([newMin, scoreRange[1]]);
    }
  };

  const handleMaxChange = (value) => {
    const newMax = parseFloat(value);
    if (newMax >= scoreRange[0]) {
      onScoreRangeChange([scoreRange[0], newMax]);
    }
  };

  return (
    <div className={styles.scoreFilter}>
      <h3 className={styles.filterTitle}>User Score</h3>
      
      <div className={styles.rangeContainer}>
        <div className={styles.rangeInputs}>
          <div className={styles.inputGroup}>
            <label className={styles.inputLabel}>Minimum Rating</label>
            <input
              type="range"
              min={minScore}
              max={maxScore}
              step="0.1"
              value={scoreRange[0]}
              onChange={(e) => handleMinChange(e.target.value)}
              className={styles.rangeSlider}
            />
            <div className={styles.scoreValue}>
              ★ {scoreRange[0].toFixed(1)}
            </div>
          </div>
          
          <div className={styles.inputGroup}>
            <label className={styles.inputLabel}>Maximum Rating</label>
            <input
              type="range"
              min={minScore}
              max={maxScore}
              step="0.1"
              value={scoreRange[1]}
              onChange={(e) => handleMaxChange(e.target.value)}
              className={styles.rangeSlider}
            />
            <div className={styles.scoreValue}>
              ★ {scoreRange[1].toFixed(1)}
            </div>
          </div>
        </div>
        
        <div className={styles.rangeDisplay}>
          <span className={styles.rangeValue}>
            ★ {scoreRange[0].toFixed(1)} - {scoreRange[1].toFixed(1)}
          </span>
        </div>
      </div>
    </div>
  );
};

export default ScoreFilter;
