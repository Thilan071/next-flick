import React, { useState } from 'react';
import TypeFilter from './TypeFilter';
import GenreFilter from './GenreFilter';
import CountryFilter from './CountryFilter';
import YearFilter from './YearFilter';
import ScoreFilter from './ScoreFilter';
import styles from './FilterSidebar.module.css';

const FilterSidebar = ({ filters, onFilterChange, type }) => {
  const [isCollapsed, setIsCollapsed] = useState(false);

  const handleReset = () => {
    onFilterChange({
      type: type || 'movies',
      genres: [],
      countries: [],
      yearRange: [1900, 2024],
      scoreRange: [0, 10]
    });
  };

  return (
    <div className={styles.filterSidebar}>
      <div className={styles.sidebarHeader}>
        <h2 className={styles.sidebarTitle}>Filters</h2>
        <div className={styles.sidebarActions}>
          <button 
            className={styles.resetButton}
            onClick={handleReset}
          >
            Reset
          </button>
          <button
            className={styles.collapseButton}
            onClick={() => setIsCollapsed(!isCollapsed)}
          >
            {isCollapsed ? '▼' : '▲'}
          </button>
        </div>
      </div>

      <div className={`${styles.filtersContainer} ${isCollapsed ? styles.collapsed : ''}`}>
        <TypeFilter
          selectedType={filters.type}
          onTypeChange={(type) => onFilterChange({ type })}
        />

        <GenreFilter
          selectedGenres={filters.genres}
          onGenresChange={(genres) => onFilterChange({ genres })}
        />

        <CountryFilter
          selectedCountries={filters.countries}
          onCountriesChange={(countries) => onFilterChange({ countries })}
        />

        <YearFilter
          yearRange={filters.yearRange}
          onYearRangeChange={(yearRange) => onFilterChange({ yearRange })}
        />

        <ScoreFilter
          scoreRange={filters.scoreRange}
          onScoreRangeChange={(scoreRange) => onFilterChange({ scoreRange })}
        />
      </div>
    </div>
  );
};

export default FilterSidebar;
