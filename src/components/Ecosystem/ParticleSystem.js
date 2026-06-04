"use client";

import { useEffect, useState } from 'react';
import styles from './Ecosystem.module.css';

export default function ParticleSystem() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  // Generate 40 random particles
  const particles = Array.from({ length: 40 }).map((_, i) => {
    const size = Math.random() * 4 + 1; // 1px to 5px
    const left = Math.random() * 100; // 0% to 100% vw
    const top = Math.random() * 100; // 0% to 100% vh
    const animationDuration = Math.random() * 20 + 10; // 10s to 30s
    const animationDelay = Math.random() * -30; // Random start time

    return (
      <div
        key={i}
        className={styles.particle}
        style={{
          width: size,
          height: size,
          left: `${left}vw`,
          top: `${top}vh`,
          animationDuration: `${animationDuration}s`,
          animationDelay: `${animationDelay}s`,
          opacity: Math.random() * 0.5 + 0.1
        }}
      />
    );
  });

  return (
    <div className={styles.particleContainer}>
      {particles}
    </div>
  );
}
