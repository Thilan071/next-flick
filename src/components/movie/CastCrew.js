import React, { useRef, useState, useEffect } from 'react';
import CastMemberCard from './CastMemberCard';
import styles from './CastCrew.module.css';

const CastCrew = ({ cast, crew }) => {
  const scrollRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  // Mock cast data if none provided
  const defaultCast = [
    {
      id: 1,
      name: "Christian Bale",
      character: "Bruce Wayne / Batman",
      profileUrl: "https://image.tmdb.org/t/p/w185/qCpZn2e3dimwbryLnqxZuI88PTi.jpg"
    },
    {
      id: 2,
      name: "Heath Ledger",
      character: "Joker",
      profileUrl: "https://image.tmdb.org/t/p/w185/5Y9HnYYa9jF4NunY9lSgJGjSe8E.jpg"
    },
    {
      id: 3,
      name: "Aaron Eckhart",
      character: "Harvey Dent / Two-Face",
      profileUrl: "https://image.tmdb.org/t/p/w185/kOMBbHOOb37nQJHmNvGrjEGqxZt.jpg"
    },
    {
      id: 4,
      name: "Michael Caine",
      character: "Alfred Pennyworth",
      profileUrl: "https://image.tmdb.org/t/p/w185/bOONEStfLMBUhzIIZUkKqwWKsRh.jpg"
    },
    {
      id: 5,
      name: "Maggie Gyllenhaal",
      character: "Rachel Dawes",
      profileUrl: "https://image.tmdb.org/t/p/w185/eElChqhIqXnxSqnhyMOpJ0tuQ0Y.jpg"
    },
    {
      id: 6,
      name: "Gary Oldman",
      character: "Commissioner Gordon",
      profileUrl: "https://image.tmdb.org/t/p/w185/2v9FVVBUrrkW2m3QOcYkuhq9A6o.jpg"
    }
  ];

  const castData = cast || defaultCast;

  const checkScrollButtons = () => {
    if (scrollRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
      setCanScrollLeft(scrollLeft > 0);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);
    }
  };

  useEffect(() => {
    const scrollContainer = scrollRef.current;
    if (scrollContainer) {
      scrollContainer.addEventListener('scroll', checkScrollButtons);
      checkScrollButtons(); // Initial check
      
      return () => {
        scrollContainer.removeEventListener('scroll', checkScrollButtons);
      };
    }
  }, [castData]);

  const scroll = (direction) => {
    if (scrollRef.current) {
      const scrollAmount = 200;
      const scrollLeft = direction === 'left' ? -scrollAmount : scrollAmount;
      
      scrollRef.current.scrollBy({
        left: scrollLeft,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section className={styles.castCrewSection}>
      <div className={styles.container}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>Cast & Crew</h2>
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
        
        <div className={styles.castContainer}>
          <div
            ref={scrollRef}
            className={styles.castScroll}
          >
            {castData.map((member) => (
              <CastMemberCard
                key={member.id}
                member={member}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CastCrew;
