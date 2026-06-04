"use client";

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';
import styles from './JourneyGraphic.module.css';

export default function JourneyGraphic() {
  const containerRef = useRef(null);
  const pathRef = useRef(null);
  const seedRef = useRef(null);
  const leaf1Ref = useRef(null);
  const leaf2Ref = useRef(null);
  const fruitRef = useRef(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: document.body,
        start: "top top",
        end: "bottom bottom",
        scrub: 1,
      }
    });

    // Seed to Sprout
    tl.to(seedRef.current, { scale: 1.5, opacity: 0.8, duration: 0.1 })
      .to(pathRef.current, { strokeDashoffset: 600, duration: 0.2 }) // Roots
      .to(pathRef.current, { strokeDashoffset: 400, duration: 0.2 }) // Sprout
      .to(pathRef.current, { strokeDashoffset: 200, duration: 0.2 }) // Young Plant
      .to(leaf1Ref.current, { scale: 1, opacity: 1, duration: 0.1 }) // Leaves growing
      .to(pathRef.current, { strokeDashoffset: 0, duration: 0.2 }) // Tree
      .to(leaf2Ref.current, { scale: 1, opacity: 1, duration: 0.1 }) // Flourishing
      .to(fruitRef.current, { scale: 1, opacity: 1, duration: 0.1 }); // Fruits

    return () => {
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  return (
    <div className={styles.graphicContainer} ref={containerRef}>
      <svg
        viewBox="0 0 100 800"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={styles.svgTree}
      >
        {/* The Seed */}
        <circle ref={seedRef} cx="50" cy="50" r="4" fill="var(--accent-color)" />
        
        {/* The Main Stem/Trunk Path */}
        <path
          ref={pathRef}
          d="M50 50 C 40 200, 60 400, 50 600 C 45 700, 50 750, 50 800"
          stroke="var(--primary-color)"
          strokeWidth="4"
          strokeLinecap="round"
          className={styles.stemPath}
        />

        {/* Leaves */}
        <path
          ref={leaf1Ref}
          d="M50 400 Q 70 380 90 410 Q 70 420 50 400"
          fill="var(--primary-color)"
          className={styles.leaf}
        />
        <path
          ref={leaf2Ref}
          d="M50 550 Q 30 530 10 560 Q 30 570 50 550"
          fill="var(--primary-color)"
          className={styles.leaf}
        />

        {/* Fruit */}
        <circle ref={fruitRef} cx="80" cy="405" r="5" fill="var(--accent-color)" className={styles.fruit} />
      </svg>
    </div>
  );
}
