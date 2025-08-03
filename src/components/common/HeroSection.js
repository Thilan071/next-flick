import React from 'react';
import styles from './HeroSection.module.css';

const HeroSection = ({ featuredContent }) => {
  // Mock featured content if none provided
  const defaultContent = {
    id: 1,
    title: "The Dark Knight",
    synopsis: "When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice.",
    backdropUrl: "https://image.tmdb.org/t/p/original/hqkIcbrOHL86UncnHIsHVcVmzue.jpg",
    rating: 9.0,
    year: 2008,
    runtime: "152 min",
    genres: ["Action", "Crime", "Drama"]
  };

  const content = featuredContent || defaultContent;

  const handleWatchTrailer = () => {
    console.log('Play trailer for:', content.title);
    // In real app, open trailer modal or navigate to trailer
  };

  const handleViewDetails = () => {
    console.log('View details for:', content.title);
    // In real app, navigate to detail page
  };

  return (
    <section className={styles.heroSection}>
      <div 
        className={styles.backdropImage}
        style={{
          backgroundImage: `url(${content.backdropUrl})`
        }}
      >
        <div className={styles.backdropOverlay}></div>
      </div>
      
      <div className={styles.heroContent}>
        <div className={styles.container}>
          <div className={styles.contentWrapper}>
            <div className={styles.heroInfo}>
              <h1 className={styles.heroTitle}>{content.title}</h1>
              
              <div className={styles.heroMeta}>
                <span className={styles.rating}>★ {content.rating}</span>
                <span className={styles.year}>{content.year}</span>
                <span className={styles.runtime}>{content.runtime}</span>
              </div>
              
              <div className={styles.genres}>
                {content.genres.map((genre, index) => (
                  <span key={index} className={styles.genre}>
                    {genre}
                  </span>
                ))}
              </div>
              
              <p className={styles.synopsis}>{content.synopsis}</p>
              
              <div className={styles.heroActions}>
                <button 
                  className={`${styles.actionButton} ${styles.primary}`}
                  onClick={handleViewDetails}
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                  </svg>
                  View Details
                </button>
                
                <button 
                  className={`${styles.actionButton} ${styles.secondary}`}
                  onClick={handleWatchTrailer}
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M8 5v14l11-7z"/>
                  </svg>
                  Watch Trailer
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
