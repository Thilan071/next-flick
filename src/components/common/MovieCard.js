import React from 'react';
import { Link } from 'react-router-dom';
import styles from './MovieCard.module.css';

const MovieCard = ({ movie, size = 'medium' }) => {
  // Mock movie data if none provided
  const defaultMovie = {
    id: 1,
    title: "Sample Movie",
    posterUrl: "https://via.placeholder.com/300x450/3B38A0/B2B0E8?text=Movie+Poster",
    rating: 8.5,
    year: 2023,
    type: 'movie'
  };

  const movieData = movie || defaultMovie;
  const detailPath = movieData.type === 'tv' ? `/tv/${movieData.id}` : `/movie/${movieData.id}`;

  return (
    <div className={`${styles.movieCard} ${styles[size]}`}>
      <Link to={detailPath} className={styles.cardLink}>
        <div className={styles.posterContainer}>
          <img
            src={movieData.posterUrl}
            alt={movieData.title}
            className={styles.poster}
            loading="lazy"
          />
          <div className={styles.overlay}>
            <div className={styles.overlayContent}>
              <button className={styles.playButton}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M8 5v14l11-7z"/>
                </svg>
              </button>
              <div className={styles.rating}>
                ★ {movieData.rating}
              </div>
            </div>
          </div>
        </div>
        
        <div className={styles.cardInfo}>
          <h3 className={styles.title}>{movieData.title}</h3>
          <div className={styles.metadata}>
            <span className={styles.year}>{movieData.year}</span>
            <span className={styles.type}>
              {movieData.type === 'tv' ? '📺' : '🎬'}
            </span>
          </div>
        </div>
      </Link>
    </div>
  );
};

export default MovieCard;
