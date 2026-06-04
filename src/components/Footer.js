import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <h2 className={styles.quote}>&quot;Every Great Tree Was Once A Seed.&quot;</h2>
        <div className={styles.bottomBar}>
          <div className={styles.logo}>Ankurana Learning Cafe</div>
          <div className={styles.copyright}>© {new Date().getFullYear()} Ankurana. All rights reserved.</div>
        </div>
      </div>
    </footer>
  );
}
