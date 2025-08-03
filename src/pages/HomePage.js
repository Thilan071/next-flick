import React from 'react';
import HeroSection from '../components/common/HeroSection';
import ContentCarousel from '../components/common/ContentCarousel';
import styles from './HomePage.module.css';

const HomePage = () => {
  // Mock data for carousels
  const trendingMovies = [
    {
      id: 1,
      title: "Avatar: The Way of Water",
      posterUrl: "https://image.tmdb.org/t/p/w500/t6HIqrRAclMCA60NsSmeqe9RmNV.jpg",
      rating: 8.1,
      year: 2022,
      type: 'movie'
    },
    {
      id: 2,
      title: "Top Gun: Maverick",
      posterUrl: "https://image.tmdb.org/t/p/w500/62HCnUTziyWcpDaBO2i1DX17ljH.jpg",
      rating: 8.3,
      year: 2022,
      type: 'movie'
    },
    {
      id: 3,
      title: "Black Panther: Wakanda Forever",
      posterUrl: "https://image.tmdb.org/t/p/w500/sv1xJUazXeYqALzczSZ3O6nkH75.jpg",
      rating: 7.3,
      year: 2022,
      type: 'movie'
    },
    {
      id: 4,
      title: "The Batman",
      posterUrl: "https://image.tmdb.org/t/p/w500/b0PlSFdDwbyK0cf5RxwDpaOJQvQ.jpg",
      rating: 8.2,
      year: 2022,
      type: 'movie'
    },
    {
      id: 5,
      title: "Doctor Strange in the Multiverse of Madness",
      posterUrl: "https://image.tmdb.org/t/p/w500/9Gtg2DzBhmYamXBS1hKAhiwbBKS.jpg",
      rating: 7.0,
      year: 2022,
      type: 'movie'
    }
  ];

  const newReleases = [
    {
      id: 6,
      title: "The Menu",
      posterUrl: "https://image.tmdb.org/t/p/w500/v31MsWhF9WFh7Qooq6xSBbmJxoG.jpg",
      rating: 7.2,
      year: 2022,
      type: 'movie'
    },
    {
      id: 7,
      title: "Glass Onion: A Knives Out Mystery",
      posterUrl: "https://image.tmdb.org/t/p/w500/vDGr1YdrlfbU9wxTOdpf3zChmv9.jpg",
      rating: 7.1,
      year: 2022,
      type: 'movie'
    },
    {
      id: 8,
      title: "Nope",
      posterUrl: "https://image.tmdb.org/t/p/w500/AcKVlWaNVVVFQwro3nLXqPljcYA.jpg",
      rating: 6.8,
      year: 2022,
      type: 'movie'
    },
    {
      id: 9,
      title: "Everything Everywhere All at Once",
      posterUrl: "https://image.tmdb.org/t/p/w500/w3LxiVYdWWRvEVdn5RYq6jIqkb1.jpg",
      rating: 8.1,
      year: 2022,
      type: 'movie'
    },
    {
      id: 10,
      title: "The Northman",
      posterUrl: "https://image.tmdb.org/t/p/w500/zhLKlUaF1SEpO58ppHIAyENkwgw.jpg",
      rating: 7.0,
      year: 2022,
      type: 'movie'
    }
  ];

  const topRatedMovies = [
    {
      id: 11,
      title: "The Shawshank Redemption",
      posterUrl: "https://image.tmdb.org/t/p/w500/q6y0Go1tsGEsmtFryDOJo3dEmqu.jpg",
      rating: 9.3,
      year: 1994,
      type: 'movie'
    },
    {
      id: 12,
      title: "The Godfather",
      posterUrl: "https://image.tmdb.org/t/p/w500/3bhkrj58Vtu7enYsRolD1fZdja1.jpg",
      rating: 9.2,
      year: 1972,
      type: 'movie'
    },
    {
      id: 13,
      title: "The Dark Knight",
      posterUrl: "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
      rating: 9.0,
      year: 2008,
      type: 'movie'
    },
    {
      id: 14,
      title: "Schindler's List",
      posterUrl: "https://image.tmdb.org/t/p/w500/sF1U4EUQS8YHUYjNl3pMGNIQyr0.jpg",
      rating: 8.9,
      year: 1993,
      type: 'movie'
    },
    {
      id: 15,
      title: "Pulp Fiction",
      posterUrl: "https://image.tmdb.org/t/p/w500/d5iIlFn5s0ImszYzBPb8JPIfbXD.jpg",
      rating: 8.9,
      year: 1994,
      type: 'movie'
    }
  ];

  const popularTVShows = [
    {
      id: 16,
      title: "House of the Dragon",
      posterUrl: "https://image.tmdb.org/t/p/w500/z2yahl2uefxDCl0nogcRBstwruJ.jpg",
      rating: 8.5,
      year: 2022,
      type: 'tv'
    },
    {
      id: 17,
      title: "Stranger Things",
      posterUrl: "https://image.tmdb.org/t/p/w500/x2LSRK2Cm7MZhjluni1msVJ3wDF.jpg",
      rating: 8.7,
      year: 2016,
      type: 'tv'
    },
    {
      id: 18,
      title: "The Boys",
      posterUrl: "https://image.tmdb.org/t/p/w500/mY7SeH4HFFxW1hiI6cWuwCRKptN.jpg",
      rating: 8.7,
      year: 2019,
      type: 'tv'
    },
    {
      id: 19,
      title: "Breaking Bad",
      posterUrl: "https://image.tmdb.org/t/p/w500/ggFHVNu6YYI5L9pCfOacjizRGt.jpg",
      rating: 9.5,
      year: 2008,
      type: 'tv'
    },
    {
      id: 20,
      title: "Better Call Saul",
      posterUrl: "https://image.tmdb.org/t/p/w500/fC2HDm5t0kHl7mTm7jxMR31cyZu.jpg",
      rating: 8.8,
      year: 2015,
      type: 'tv'
    }
  ];

  return (
    <div className={styles.homePage}>
      <HeroSection />
      
      <div className={styles.contentSection}>
        <div className={styles.container}>
          <ContentCarousel 
            title="Trending Movies" 
            movies={trendingMovies}
            cardSize="large"
          />
          
          <ContentCarousel 
            title="New Releases" 
            movies={newReleases}
            cardSize="medium"
          />
          
          <ContentCarousel 
            title="Top Rated Movies" 
            movies={topRatedMovies}
            cardSize="medium"
          />
          
          <ContentCarousel 
            title="Popular TV Shows" 
            movies={popularTVShows}
            cardSize="medium"
          />
          
          {/* Placeholder carousels for logged-in users */}
          <ContentCarousel 
            title="Continue Watching" 
            movies={trendingMovies.slice(0, 3)}
            cardSize="medium"
          />
          
          <ContentCarousel 
            title="Recommended for You" 
            movies={topRatedMovies.slice(0, 4)}
            cardSize="medium"
          />
        </div>
      </div>
    </div>
  );
};

export default HomePage;
