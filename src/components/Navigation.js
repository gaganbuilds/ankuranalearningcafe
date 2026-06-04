import { useState, useEffect } from 'react';
import styles from './Navigation.module.css';

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`${styles.navbar} ${scrolled ? styles.scrolled : ''}`}>
      <div className={styles.container}>
        <div className={styles.logo}>
          <a href="#hero">Ankurana</a>
        </div>
        <div className={styles.links}>
          <a href="#challenge">The Problem</a>
          <a href="#philosophy">The Philosophy</a>
          <a href="#journey">The Journey</a>
          <a href="#impact">Impact</a>
          <a href="#thoughts">Thoughts</a>
          <a href="#partner" className={styles.cta}>Partner With Us</a>
        </div>
      </div>
    </nav>
  );
}
