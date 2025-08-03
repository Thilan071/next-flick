import React, { useState } from 'react';
import styles from './MediaTabs.module.css';

const MediaTabs = ({ movieId }) => {
  const [activeTab, setActiveTab] = useState('trailers');

  const tabs = [
    { id: 'trailers', label: 'Trailers', count: 3 },
    { id: 'clips', label: 'Clips', count: 5 },
    { id: 'photos', label: 'Photos', count: 24 }
  ];

  // Mock media data
  const mediaData = {
    trailers: [
      {
        id: 1,
        title: "Official Trailer",
        thumbnail: "https://img.youtube.com/vi/EXeTwQWrcwY/maxresdefault.jpg",
        duration: "2:30"
      },
      {
        id: 2,
        title: "Teaser Trailer",
        thumbnail: "https://img.youtube.com/vi/EXeTwQWrcwY/maxresdefault.jpg",
        duration: "1:45"
      },
      {
        id: 3,
        title: "Final Trailer",
        thumbnail: "https://img.youtube.com/vi/EXeTwQWrcwY/maxresdefault.jpg",
        duration: "2:15"
      }
    ],
    clips: [
      {
        id: 4,
        title: "Hospital Scene",
        thumbnail: "https://img.youtube.com/vi/EXeTwQWrcwY/maxresdefault.jpg",
        duration: "3:20"
      },
      {
        id: 5,
        title: "Chase Scene",
        thumbnail: "https://img.youtube.com/vi/EXeTwQWrcwY/maxresdefault.jpg",
        duration: "4:15"
      }
    ],
    photos: [
      {
        id: 6,
        url: "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
        alt: "Behind the scenes photo 1"
      },
      {
        id: 7,
        url: "https://image.tmdb.org/t/p/w500/hqkIcbrOHL86UncnHIsHVcVmzue.jpg",
        alt: "Behind the scenes photo 2"
      }
    ]
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case 'trailers':
      case 'clips':
        return (
          <div className={styles.videoGrid}>
            {mediaData[activeTab].map((video) => (
              <div key={video.id} className={styles.videoItem}>
                <div className={styles.thumbnailContainer}>
                  <img
                    src={video.thumbnail}
                    alt={video.title}
                    className={styles.thumbnail}
                  />
                  <div className={styles.playOverlay}>
                    <button className={styles.playButton}>
                      <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M8 5v14l11-7z"/>
                      </svg>
                    </button>
                  </div>
                  <div className={styles.duration}>{video.duration}</div>
                </div>
                <h4 className={styles.videoTitle}>{video.title}</h4>
              </div>
            ))}
          </div>
        );
      case 'photos':
        return (
          <div className={styles.photoGrid}>
            {mediaData.photos.map((photo) => (
              <div key={photo.id} className={styles.photoItem}>
                <img
                  src={photo.url}
                  alt={photo.alt}
                  className={styles.photo}
                />
                <div className={styles.photoOverlay}>
                  <button className={styles.expandButton}>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M7 14H5v5h5v-2H7v-3zm-2-4h2V7h3V5H5v5zm12 7h-3v2h5v-5h-2v3zM14 5v2h3v3h2V5h-5z"/>
                    </svg>
                  </button>
                </div>
              </div>
            ))}
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <section className={styles.mediaTabsSection}>
      <div className={styles.container}>
        <div className={styles.tabsHeader}>
          <div className={styles.tabsList}>
            {tabs.map((tab) => (
              <button
                key={tab.id}
                className={`${styles.tab} ${activeTab === tab.id ? styles.active : ''}`}
                onClick={() => setActiveTab(tab.id)}
              >
                {tab.label}
                <span className={styles.tabCount}>({tab.count})</span>
              </button>
            ))}
          </div>
        </div>
        
        <div className={styles.tabContent}>
          {renderTabContent()}
        </div>
      </div>
    </section>
  );
};

export default MediaTabs;
