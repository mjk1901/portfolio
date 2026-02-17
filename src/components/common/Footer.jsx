import styles from '../../styles/Footer.module.css';

const Footer = () => (
  <footer className={styles.footer}>
    <div className="container">
      <p className={styles.footerText}>
        © {new Date().getFullYear()} Mitanshu Kariya. All rights reserved.
      </p>
      <p className={styles.footerSubtext}>
        Built with React, CSS, and Lucide Icons.
      </p>
    </div>
  </footer>
);

export default Footer;