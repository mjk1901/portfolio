import SkillCard from '../ui/SkillCard';
import { skills } from '../data/skills';
import styles from '../../styles/Skills.module.css';

const Skills = () => (
  <section id="skills" className={`${styles.section} bg-gray-900`}>
    <div className="container">
      <h2 className={styles.title}>My Technical Skills</h2>
      <div className={styles['skills-grid']}>
        {skills.map((skill) => (
          <SkillCard key={skill.name} icon={skill.icon} name={skill.name} />
        ))}
      </div>
    </div>
  </section>
);

export default Skills;