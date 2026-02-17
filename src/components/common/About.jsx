import styles from '../../styles/About.module.css';
import profilepic from "../../mitanshu_profile.jpg"

const About = () => (
  <section id="about" className="section bg-gray-800">
    <div className="container">
      <div className={styles.aboutGrid}>
        <div className={styles.aboutTextContainer}>
          <h2>About Me</h2>
          <p className={styles.aboutText}>
            Hello! I'm a software developer with a passion for creating elegant and efficient solutions to complex problems. 
            I have experience in both front-end and back-end development, with a strong focus on .NET and React.
          </p>
          <p className={styles.aboutText}>
            I'm a quick learner, a collaborative team player, and I'm always eager to take on new challenges and learn new technologies. 
            My goal is to leverage my skills to build high-quality software that makes a real impact.
          </p>
          <p className={styles.aboutText}>
            When I'm not coding, you can find me reading books, playing table tennis, or exploring new places.
          </p>
        </div>
        <div className={styles.aboutImageContainer}>
          <img
            src={profilepic}
            alt="Mitanshu Kariya - Professional headshot"
            className={styles.aboutImage}
          />
        </div>
      </div>
    </div>
  </section>
);

export default About;