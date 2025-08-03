import React from 'react';
import styles from './CastMemberCard.module.css';

const CastMemberCard = ({ member }) => {
  // Mock member data if none provided
  const defaultMember = {
    id: 1,
    name: "Sample Actor",
    character: "Character Name",
    profileUrl: "https://via.placeholder.com/185x278/3B38A0/B2B0E8?text=Actor"
  };

  const memberData = member || defaultMember;

  return (
    <div className={styles.castMemberCard}>
      <div className={styles.profileContainer}>
        <img
          src={memberData.profileUrl}
          alt={memberData.name}
          className={styles.profileImage}
          loading="lazy"
        />
        <div className={styles.overlay}>
          <div className={styles.overlayContent}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
            </svg>
          </div>
        </div>
      </div>
      
      <div className={styles.memberInfo}>
        <h3 className={styles.memberName}>{memberData.name}</h3>
        <p className={styles.characterName}>{memberData.character}</p>
      </div>
    </div>
  );
};

export default CastMemberCard;
