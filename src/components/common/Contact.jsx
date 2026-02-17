import { Mail, Github, Linkedin } from 'lucide-react';
import styles from '../../styles/Contact.module.css';

const Contact = () => (
  <section id="contact" className="section bg-gray-900">
    <div className="container">
      <div className={styles.contactContainer}>
        <h2 className={styles.contactTitle}>Get In Touch</h2>
        <p className={styles.contactText}>
          I'm currently open to new opportunities. Whether you have a project in mind 
          or just want to say hi, feel free to reach out!
        </p>
        
        <div className={styles.socialLinks}>
          <a href="mailto:mitanshu.kariya@gmail.com" className={styles.socialLink} aria-label="Email">
            <Mail className={styles.socialIcon} />
            <span className={styles.socialLabel}>Email</span>
          </a>
          
          <a href="https://github.com/mjk1901" className={styles.socialLink} aria-label="GitHub" target="_blank" rel="noopener noreferrer">
            <Github className={styles.socialIcon} />
            <span className={styles.socialLabel}>GitHub</span>
          </a>
          
          <a href="https://www.linkedin.com/in/mitanshu-kariya-63276815b/" className={styles.socialLink} aria-label="LinkedIn" target="_blank" rel="noopener noreferrer">
            <Linkedin className={styles.socialIcon} />
            <span className={styles.socialLabel}>LinkedIn</span>
          </a>
        </div>
      </div>
    </div>
  </section>
);

export default Contact;