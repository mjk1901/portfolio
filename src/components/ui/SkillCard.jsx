import styles from '../../styles/SkillCard.module.css';

const SkillCard = ({ icon, name }) => (
  <div className={styles.skillCard}>
    <div className={styles.skillIconWrapper}>{icon}</div>
    <span className={styles.skillName}>{name}</span>
  </div>
);

export default SkillCard;