import React from 'react';
import ContentCarousel from '../common/ContentCarousel';
import styles from './RecommendationsSection.module.css';

const RecommendationsSection = ({ movies }) => {
  // Mock recommendations if none provided
  const defaultMovies = [
    {
      id: 21,
      title: "Batman Begins",
      posterUrl: "https://image.tmdb.org/t/p/w500/4MpN4kIEqUjW8OTtLAMGEtthDFW.jpg",
      rating: 8.2,
      year: 2005,
      type: 'movie'
    },
    {
      id: 22,
      title: "The Dark Knight Rises",
      posterUrl: "https://image.tmdb.org/t/p/w500/hr0L2aueqlP2BYUblTTjmtn0hw4.jpg",
      rating: 8.4,
      year: 2012,
      type: 'movie'
    },
    {
      id: 23,
      title: "Joker",
      posterUrl: "https://image.tmdb.org/t/p/w500/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg",
      rating: 8.4,
      year: 2019,
      type: 'movie'
    },
    {
      id: 24,
      title: "Inception",
      posterUrl: "https://image.tmdb.org/t/p/w500/9gk7adHYeDvHkCSEqAvQNLV5Uge.jpg",
      rating: 8.8,
      year: 2010,
      type: 'movie'
    }
  ];

  const recommendedMovies = movies || defaultMovies;

  return (
    <section className={styles.recommendationsSection}>
      <div className={styles.container}>
        <h2 className={styles.sectionTitle}>You Might Also Like</h2>
        
        <div className={styles.recommendationsGrid}>
          {recommendedMovies.map((movie) => (
            <div key={movie.id} className={styles.recommendationCard}>
              <div className={styles.posterContainer}>
                <img
                  src={movie.posterUrl}
                  alt={movie.title}
                  className={styles.poster}
                />
                <div className={styles.overlay}>
                  <div className={styles.overlayContent}>
                    <button className={styles.playButton}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M8 5v14l11-7z"/>
                      </svg>
                    </button>
                    <div className={styles.rating}>
                      ★ {movie.rating}
                    </div>
                  </div>
                </div>
              </div>
              
              <div className={styles.movieInfo}>
                <h3 className={styles.movieTitle}>{movie.title}</h3>
                <div className={styles.movieMeta}>
                  <span className={styles.year}>{movie.year}</span>
                  <span className={styles.type}>
                    {movie.type === 'tv' ? '📺' : '🎬'}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default RecommendationsSection;
