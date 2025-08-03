import React from 'react';
import { useParams } from 'react-router-dom';
import DetailPageHeader from '../components/movie/DetailPageHeader';
import Synopsis from '../components/movie/Synopsis';
import Ratings from '../components/movie/Ratings';
import CastCrew from '../components/movie/CastCrew';
import MediaTabs from '../components/movie/MediaTabs';
import RecommendationsSection from '../components/movie/RecommendationsSection';
import UserReviewsSection from '../components/movie/UserReviewsSection';
import styles from './MovieDetailPage.module.css';

const MovieDetailPage = () => {
  const { id } = useParams();
  
  // Mock movie data - in real app, this would be fetched based on the ID
  const movieData = {
    id: parseInt(id),
    title: "The Dark Knight",
    backdropUrl: "https://image.tmdb.org/t/p/original/hqkIcbrOHL86UncnHIsHVcVmzue.jpg",
    posterUrl: "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
    releaseYear: 2008,
    rating: 9.0,
    runtime: "152 min",
    genres: ["Action", "Crime", "Drama"],
    tagline: "Why So Serious?",
    overview: "Batman raises the stakes in his war on crime. With the help of Lt. Jim Gordon and District Attorney Harvey Dent, Batman sets out to dismantle the remaining criminal organizations that plague the streets. But a criminal mastermind known as the Joker rises from the chaos to wreak havoc on the people of Gotham, forcing Batman to accept one of the greatest psychological and physical tests of his ability to fight injustice.",
    director: "Christopher Nolan",
    writers: ["Jonathan Nolan", "Christopher Nolan"]
  };

  const ratingsData = {
    imdb: { score: 9.0, maxScore: 10 },
    rottenTomatoes: { score: 94, maxScore: 100 },
    metacritic: { score: 84, maxScore: 100 }
  };

  const castData = [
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
    }
  ];

  const recommendedMovies = [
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

  return (
    <div className={styles.movieDetailPage}>
      <DetailPageHeader movieData={movieData} />
      
      <div className={styles.contentSection}>
        <div className={styles.container}>
          <div className={styles.mainContent}>
            <div className={styles.leftColumn}>
              <Synopsis 
                overview={movieData.overview}
                director={movieData.director}
                writers={movieData.writers}
              />
              <Ratings ratings={ratingsData} />
              <CastCrew cast={castData} />
              <MediaTabs movieId={movieData.id} />
              <UserReviewsSection movieId={movieData.id} />
            </div>
            
            <div className={styles.rightColumn}>
              <RecommendationsSection movies={recommendedMovies} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieDetailPage;
