import ProjectCard from '../ui/ProjectCard';
import { projects } from '../data/projects';
import styles from '../../styles/Projects.module.css';

// DEBUG: Console log to verify data loads
console.log('Projects data:', projects);

const Projects = () => (
  <section id="projects" className="section bg-gray-800">
    <div className="container">
      <h2>Featured Projects</h2>
      <div className={styles.projectsGrid}>
        {projects && projects.map((project) => (
          <ProjectCard key={project.title} {...project} />
        ))}
      </div>
    </div>
  </section>
);

export default Projects;