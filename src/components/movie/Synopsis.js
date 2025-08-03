import React from 'react';
import styles from './Synopsis.module.css';

const Synopsis = ({ overview, director, writers }) => {
  // Mock data if none provided
  const defaultOverview = "Batman raises the stakes in his war on crime. With the help of Lt. Jim Gordon and District Attorney Harvey Dent, Batman sets out to dismantle the remaining criminal organizations that plague the streets. But a criminal mastermind known as the Joker rises from the chaos to wreak havoc on the people of Gotham, forcing Batman to accept one of the greatest psychological and physical tests of his ability to fight injustice.";
  const defaultDirector = "Christopher Nolan";
  const defaultWriters = ["Jonathan Nolan", "Christopher Nolan"];

  const synopsisData = {
    overview: overview || defaultOverview,
    director: director || defaultDirector,
    writers: writers || defaultWriters
  };

  return (
    <section className={styles.synopsisSection}>
      <div className={styles.container}>
        <div className={styles.synopsisContent}>
          <div className={styles.overviewSection}>
            <h2 className={styles.sectionTitle}>Synopsis</h2>
            <p className={styles.overview}>{synopsisData.overview}</p>
          </div>
          
          <div className={styles.creditsSection}>
            <div className={styles.creditItem}>
              <h3 className={styles.creditLabel}>Director</h3>
              <p className={styles.creditValue}>{synopsisData.director}</p>
            </div>
            
            <div className={styles.creditItem}>
              <h3 className={styles.creditLabel}>Writers</h3>
              <p className={styles.creditValue}>
                {synopsisData.writers.join(', ')}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Synopsis;
