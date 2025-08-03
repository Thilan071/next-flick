import React from 'react';
import styles from './DetailPageHeader.module.css';

const DetailPageHeader = ({ movieData }) => {
  // Mock movie data if none provided
  const defaultData = {
    id: 1,
    title: "The Dark Knight",
    backdropUrl: "https://image.tmdb.org/t/p/original/hqkIcbrOHL86UncnHIsHVcVmzue.jpg",
    posterUrl: "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
    releaseYear: 2008,
    rating: 9.0,
    runtime: "152 min",
    genres: ["Action", "Crime", "Drama"],
    tagline: "Why So Serious?",
    overview: "Batman raises the stakes in his war on crime. With the help of Lt. Jim Gordon and District Attorney Harvey Dent, Batman sets out to dismantle the remaining criminal organizations that plague the streets."
  };

  const data = movieData || defaultData;

  const handleAddToWatchlist = () => {
    console.log('Added to watchlist:', data.title);
    // In real app, add to user's watchlist
  };

  const handleWhereToWatch = () => {
    console.log('Where to watch:', data.title);
    // In real app, show streaming/purchase options
  };

  return (
    <section className={styles.detailHeader}>
      <div 
        className={styles.backdropImage}
        style={{
          backgroundImage: `url(${data.backdropUrl})`
        }}
      >
        <div className={styles.backdropOverlay}></div>
      </div>
      
      <div className={styles.headerContent}>
        <div className={styles.container}>
          <div className={styles.contentWrapper}>
            <div className={styles.posterSection}>
              <img
                src={data.posterUrl}
                alt={data.title}
                className={styles.poster}
              />
            </div>
            
            <div className={styles.infoSection}>
              <div className={styles.titleSection}>
                <h1 className={styles.title}>{data.title}</h1>
                {data.tagline && (
                  <p className={styles.tagline}>"{data.tagline}"</p>
                )}
              </div>
              
              <div className={styles.metadata}>
                <div className={styles.metaItem}>
                  <span className={styles.rating}>★ {data.rating}</span>
                </div>
                <div className={styles.metaItem}>
                  <span className={styles.year}>{data.releaseYear}</span>
                </div>
                <div className={styles.metaItem}>
                  <span className={styles.runtime}>{data.runtime}</span>
                </div>
              </div>
              
              <div className={styles.genres}>
                {data.genres.map((genre, index) => (
                  <span key={index} className={styles.genre}>
                    {genre}
                  </span>
                ))}
              </div>
              
              <div className={styles.actions}>
                <button 
                  className={`${styles.actionButton} ${styles.primary}`}
                  onClick={handleWhereToWatch}
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M8 5v14l11-7z"/>
                  </svg>
                  Where to Watch
                </button>
                
                <button 
                  className={`${styles.actionButton} ${styles.secondary}`}
                  onClick={handleAddToWatchlist}
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"/>
                  </svg>
                  Add to Watchlist
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DetailPageHeader;
