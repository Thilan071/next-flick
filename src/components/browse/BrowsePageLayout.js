import React from 'react';
import styles from './BrowsePageLayout.module.css';

const BrowsePageLayout = ({ sidebar, content }) => {
  return (
    <div className={styles.browseLayout}>
      <div className={styles.container}>
        <div className={styles.layoutGrid}>
          <aside className={styles.sidebar}>
            {sidebar}
          </aside>
          
          <main className={styles.content}>
            {content}
          </main>
        </div>
      </div>
    </div>
  );
};

export default BrowsePageLayout;
