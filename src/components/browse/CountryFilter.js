import React, { useState } from 'react';
import styles from './CountryFilter.module.css';

const CountryFilter = ({ selectedCountries, onCountriesChange }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const countries = [
    'USA', 'United Kingdom', 'Canada', 'Australia', 'France', 'Germany',
    'Italy', 'Spain', 'Japan', 'South Korea', 'China', 'India',
    'Brazil', 'Mexico', 'Argentina', 'Russia', 'Sweden', 'Norway',
    'Denmark', 'Netherlands', 'Belgium', 'Switzerland', 'Austria',
    'Poland', 'Czech Republic', 'Hungary', 'Greece', 'Turkey',
    'Ireland', 'Finland', 'Portugal', 'Israel', 'South Africa',
    'Thailand', 'Indonesia', 'Philippines', 'Malaysia', 'Singapore',
    'New Zealand', 'Chile', 'Colombia', 'Peru', 'Venezuela'
  ];

  const filteredCountries = countries.filter(country =>
    country.toLowerCase().includes(searchQuery.toLowerCase()) &&
    !selectedCountries.includes(country)
  );

  const handleCountrySelect = (country) => {
    if (!selectedCountries.includes(country)) {
      onCountriesChange([...selectedCountries, country]);
    }
    setSearchQuery('');
    setIsDropdownOpen(false);
  };

  const handleCountryRemove = (country) => {
    onCountriesChange(selectedCountries.filter(c => c !== country));
  };

  const handleClearAll = () => {
    onCountriesChange([]);
  };

  return (
    <div className={styles.countryFilter}>
      <div className={styles.filterHeader}>
        <h3 className={styles.filterTitle}>Countries</h3>
        {selectedCountries.length > 0 && (
          <button 
            className={styles.clearButton}
            onClick={handleClearAll}
          >
            Clear ({selectedCountries.length})
          </button>
        )}
      </div>

      <div className={styles.searchContainer}>
        <input
          type="text"
          placeholder="Search countries..."
          value={searchQuery}
          onChange={(e) => {
            setSearchQuery(e.target.value);
            setIsDropdownOpen(true);
          }}
          onFocus={() => setIsDropdownOpen(true)}
          className={styles.searchInput}
        />
        
        {isDropdownOpen && searchQuery && filteredCountries.length > 0 && (
          <div className={styles.dropdown}>
            {filteredCountries.slice(0, 8).map((country) => (
              <button
                key={country}
                className={styles.dropdownItem}
                onClick={() => handleCountrySelect(country)}
              >
                {country}
              </button>
            ))}
          </div>
        )}
      </div>

      {selectedCountries.length > 0 && (
        <div className={styles.selectedCountries}>
          {selectedCountries.map((country) => (
            <div key={country} className={styles.countryTag}>
              <span className={styles.countryName}>{country}</span>
              <button
                className={styles.removeButton}
                onClick={() => handleCountryRemove(country)}
                aria-label={`Remove ${country}`}
              >
                ×
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default CountryFilter;
