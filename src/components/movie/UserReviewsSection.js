import React, { useState } from 'react';
import styles from './UserReviewsSection.module.css';

const UserReviewsSection = ({ movieId }) => {
  const [reviews, setReviews] = useState([
    {
      id: 1,
      author: "MovieBuff2023",
      rating: 9,
      date: "2023-12-15",
      content: "Absolutely incredible film! Heath Ledger's performance as the Joker is legendary and the plot keeps you on the edge of your seat throughout. Christopher Nolan has crafted a masterpiece that transcends the superhero genre.",
      likes: 42,
      helpful: true
    },
    {
      id: 2,
      author: "CinemaLover",
      rating: 8,
      date: "2023-12-10",
      content: "A dark and gritty take on Batman that really explores the psychological aspects of both Batman and his villains. The cinematography and action sequences are top-notch.",
      likes: 28,
      helpful: false
    },
    {
      id: 3,
      author: "FilmCritic99",
      rating: 10,
      date: "2023-12-08",
      content: "This movie redefined what a superhero film could be. The moral complexity, the outstanding performances, and the direction make this not just a great superhero movie, but a great movie period.",
      likes: 67,
      helpful: true
    }
  ]);

  const [showWriteReview, setShowWriteReview] = useState(false);
  const [newReview, setNewReview] = useState({ rating: 5, content: '' });

  const handleSubmitReview = (e) => {
    e.preventDefault();
    const review = {
      id: reviews.length + 1,
      author: "You",
      rating: newReview.rating,
      date: new Date().toISOString().split('T')[0],
      content: newReview.content,
      likes: 0,
      helpful: false
    };
    setReviews([review, ...reviews]);
    setNewReview({ rating: 5, content: '' });
    setShowWriteReview(false);
  };

  const handleLikeReview = (reviewId) => {
    setReviews(reviews.map(review => 
      review.id === reviewId 
        ? { ...review, likes: review.likes + 1, helpful: !review.helpful }
        : review
    ));
  };

  return (
    <section className={styles.reviewsSection}>
      <div className={styles.container}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>User Reviews</h2>
          <button 
            className={styles.writeReviewBtn}
            onClick={() => setShowWriteReview(!showWriteReview)}
          >
            {showWriteReview ? 'Cancel' : 'Write Review'}
          </button>
        </div>

        {showWriteReview && (
          <form className={styles.reviewForm} onSubmit={handleSubmitReview}>
            <div className={styles.formGroup}>
              <label className={styles.label}>Rating</label>
              <div className={styles.ratingInput}>
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((star) => (
                  <button
                    key={star}
                    type="button"
                    className={`${styles.star} ${star <= newReview.rating ? styles.filled : ''}`}
                    onClick={() => setNewReview({ ...newReview, rating: star })}
                  >
                    ★
                  </button>
                ))}
                <span className={styles.ratingValue}>{newReview.rating}/10</span>
              </div>
            </div>
            
            <div className={styles.formGroup}>
              <label className={styles.label}>Your Review</label>
              <textarea
                className={styles.textarea}
                value={newReview.content}
                onChange={(e) => setNewReview({ ...newReview, content: e.target.value })}
                placeholder="Share your thoughts about this movie..."
                rows={4}
                required
              />
            </div>
            
            <button type="submit" className={styles.submitBtn}>
              Post Review
            </button>
          </form>
        )}

        <div className={styles.reviewsList}>
          {reviews.map((review) => (
            <div key={review.id} className={styles.reviewItem}>
              <div className={styles.reviewHeader}>
                <div className={styles.authorInfo}>
                  <div className={styles.avatar}>
                    {review.author.charAt(0).toUpperCase()}
                  </div>
                  <div className={styles.authorDetails}>
                    <h4 className={styles.authorName}>{review.author}</h4>
                    <span className={styles.reviewDate}>
                      {new Date(review.date).toLocaleDateString()}
                    </span>
                  </div>
                </div>
                
                <div className={styles.reviewRating}>
                  <span className={styles.ratingStars}>
                    {'★'.repeat(Math.floor(review.rating / 2))}
                    {'☆'.repeat(5 - Math.floor(review.rating / 2))}
                  </span>
                  <span className={styles.ratingNumber}>{review.rating}/10</span>
                </div>
              </div>
              
              <p className={styles.reviewContent}>{review.content}</p>
              
              <div className={styles.reviewActions}>
                <button 
                  className={`${styles.likeBtn} ${review.helpful ? styles.liked : ''}`}
                  onClick={() => handleLikeReview(review.id)}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M7.41 15.41L12 10.83l4.59 4.58L18 14l-6-6-6 6z"/>
                  </svg>
                  Helpful ({review.likes})
                </button>
                
                <button className={styles.replyBtn}>
                  Reply
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default UserReviewsSection;
