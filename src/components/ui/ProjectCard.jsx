import { Github } from 'lucide-react';
import styles from '../../styles/ProjectCard.module.css';

const ProjectCard = ({ title, description, imageUrl, tags, liveUrl, repoUrl }) => (
  <div className={styles.projectCard}>
    <div className={styles.projectCardContent}>
      <h3 className={styles.projectCardTitle}>{title}</h3>
      <div className={styles.projectTagContainer}>
        {tags.map((tag) => (
          <span key={tag} className={styles.projectTag}>
            {tag}
          </span>
        ))}
      </div>
      <p className={styles.projectCardDescription}>{description}</p>
      <div className={styles.projectCardLinks}>
        <a
          href={repoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={`${styles.projectLink} ${styles.projectGithubLink}`}
        >
          <Github size={20} />
          GitHub
        </a>
      </div>
    </div>
  </div>
);

export default ProjectCard;