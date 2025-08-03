import React, { useRef, useState, useEffect } from 'react';
import MovieCard from './MovieCard';
import styles from './ContentCarousel.module.css';

const ContentCarousel = ({ title, movies, cardSize = 'medium' }) => {
  const carouselRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  // Mock movies data if none provided
  const defaultMovies = [
    {
      id: 1,
      title: "The Dark Knight",
      posterUrl: "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
      rating: 9.0,
      year: 2008,
      type: 'movie'
    },
    {
      id: 2,
      title: "Breaking Bad",
      posterUrl: "https://image.tmdb.org/t/p/w500/ggFHVNu6YYI5L9pCfOacjizRGt.jpg",
      rating: 9.5,
      year: 2008,
      type: 'tv'
    },
    {
      id: 3,
      title: "Inception",
      posterUrl: "https://image.tmdb.org/t/p/w500/9gk7adHYeDvHkCSEqAvQNLV5Uge.jpg",
      rating: 8.8,
      year: 2010,
      type: 'movie'
    },
    {
      id: 4,
      title: "Game of Thrones",
      posterUrl: "https://image.tmdb.org/t/p/w500/u3bZgnGQ9T01sWNhyveQz0wH0Hl.jpg",
      rating: 9.3,
      year: 2011,
      type: 'tv'
    },
    {
      id: 5,
      title: "The Matrix",
      posterUrl: "https://image.tmdb.org/t/p/w500/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg",
      rating: 8.7,
      year: 1999,
      type: 'movie'
    },
    {
      id: 6,
      title: "Pulp Fiction",
      posterUrl: "https://image.tmdb.org/t/p/w500/d5iIlFn5s0ImszYzBPb8JPIfbXD.jpg",
      rating: 8.9,
      year: 1994,
      type: 'movie'
    }
  ];

  const movieList = movies || defaultMovies;

  const checkScrollButtons = () => {
    if (carouselRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = carouselRef.current;
      setCanScrollLeft(scrollLeft > 0);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);
    }
  };

  useEffect(() => {
    const carousel = carouselRef.current;
    if (carousel) {
      carousel.addEventListener('scroll', checkScrollButtons);
      checkScrollButtons(); // Initial check
      
      return () => {
        carousel.removeEventListener('scroll', checkScrollButtons);
      };
    }
  }, [movieList]);

  const scroll = (direction) => {
    if (carouselRef.current) {
      const scrollAmount = cardSize === 'large' ? 270 : cardSize === 'medium' ? 220 : 170;
      const scrollLeft = direction === 'left' ? -scrollAmount : scrollAmount;
      
      carouselRef.current.scrollBy({
        left: scrollLeft,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section className={styles.carouselSection}>
      <div className={styles.carouselHeader}>
        <h2 className={styles.carouselTitle}>{title}</h2>
        <div className={styles.scrollControls}>
          <button
            className={`${styles.scrollButton} ${!canScrollLeft ? styles.disabled : ''}`}
            onClick={() => scroll('left')}
            disabled={!canScrollLeft}
            aria-label="Scroll left"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z"/>
            </svg>
          </button>
          <button
            className={`${styles.scrollButton} ${!canScrollRight ? styles.disabled : ''}`}
            onClick={() => scroll('right')}
            disabled={!canScrollRight}
            aria-label="Scroll right"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"/>
            </svg>
          </button>
        </div>
      </div>
      
      <div className={styles.carouselContainer}>
        <div
          ref={carouselRef}
          className={styles.carousel}
        >
          {movieList.map((movie) => (
            <MovieCard
              key={movie.id}
              movie={movie}
              size={cardSize}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ContentCarousel;
