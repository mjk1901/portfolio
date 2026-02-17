import styles from '../../styles/Hero.module.css';

const Hero = () => (
  <section id="hero" className={`${styles.hero} bg-gray-900`}>
    <div className="container">
      <div className={styles['hero-content']}>
        <h1 className={styles['hero-title']}>
          Hi, I'm <span className={styles['hero-name']}>Mitanshu Kariya</span>
        </h1>
        <p className={styles['hero-subtitle']}>
          A Full-Stack Developer passionate about building modern, scalable web applications.
        </p>
        <div className={styles['hero-button-container']}>
          <a href="#projects" className={`${styles['hero-button']} ${styles['hero-primary']}`}>
            View My Work
          </a>
          <a href="#contact" className={`${styles['hero-button']} ${styles['hero-secondary']}`}>
            Get In Touch
          </a>
        </div>
      </div>
    </div>
  </section>
);

export default Hero;