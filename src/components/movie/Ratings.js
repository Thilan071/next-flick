import React from 'react';
import styles from './Ratings.module.css';

const Ratings = ({ ratings }) => {
  // Mock data if none provided
  const defaultRatings = {
    imdb: { score: 9.0, maxScore: 10 },
    rottenTomatoes: { score: 94, maxScore: 100 },
    metacritic: { score: 84, maxScore: 100 }
  };

  const ratingsData = ratings || defaultRatings;

  const getRatingColor = (score, maxScore, platform) => {
    const percentage = (score / maxScore) * 100;
    
    if (platform === 'rottenTomatoes') {
      return percentage >= 70 ? '#28a745' : percentage >= 60 ? '#ffc107' : '#dc3545';
    }
    
    if (percentage >= 80) return 'var(--accent-primary)';
    if (percentage >= 60) return '#ffc107';
    return '#dc3545';
  };

  return (
    <section className={styles.ratingsSection}>
      <div className={styles.container}>
        <h2 className={styles.sectionTitle}>Ratings & Reviews</h2>
        
        <div className={styles.ratingsGrid}>
          <div className={styles.ratingItem}>
            <div className={styles.ratingHeader}>
              <div className={styles.platformLogo}>
                <img 
                  src="https://upload.wikimedia.org/wikipedia/commons/6/69/IMDB_Logo_2016.svg" 
                  alt="IMDb"
                  className={styles.logoImage}
                />
              </div>
              <span className={styles.platformName}>IMDb</span>
            </div>
            <div className={styles.ratingValue}>
              <span 
                className={styles.score}
                style={{ color: getRatingColor(ratingsData.imdb.score, ratingsData.imdb.maxScore, 'imdb') }}
              >
                {ratingsData.imdb.score}
              </span>
              <span className={styles.maxScore}>/{ratingsData.imdb.maxScore}</span>
            </div>
          </div>

          <div className={styles.ratingItem}>
            <div className={styles.ratingHeader}>
              <div className={styles.platformLogo}>
                <svg width="32" height="32" viewBox="0 0 32 32" fill="currentColor">
                  <circle cx="16" cy="16" r="15" fill="#ff6b00"/>
                  <path d="M16 5l3.5 10.5h11L22 21l3.5 10.5L16 26l-9.5 5.5L10 21 1.5 15.5h11L16 5z" fill="white"/>
                </svg>
              </div>
              <span className={styles.platformName}>Rotten Tomatoes</span>
            </div>
            <div className={styles.ratingValue}>
              <span 
                className={styles.score}
                style={{ color: getRatingColor(ratingsData.rottenTomatoes.score, ratingsData.rottenTomatoes.maxScore, 'rottenTomatoes') }}
              >
                {ratingsData.rottenTomatoes.score}%
              </span>
            </div>
          </div>

          <div className={styles.ratingItem}>
            <div className={styles.ratingHeader}>
              <div className={styles.platformLogo}>
                <div className={styles.metacriticLogo}>MC</div>
              </div>
              <span className={styles.platformName}>Metacritic</span>
            </div>
            <div className={styles.ratingValue}>
              <span 
                className={styles.score}
                style={{ color: getRatingColor(ratingsData.metacritic.score, ratingsData.metacritic.maxScore, 'metacritic') }}
              >
                {ratingsData.metacritic.score}
              </span>
              <span className={styles.maxScore}>/100</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Ratings;
