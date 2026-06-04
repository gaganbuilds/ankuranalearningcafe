"use client";

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';
import styles from './Ecosystem.module.css';

export default function DynamicBackground() {
  const bgRef = useRef(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    // Color palette progression
    // 0% - Seed: Dark rich soil (#0d0b0a)
    // 25% - Sprout: Earthy brown (#1c1612)
    // 50% - Young Plant: Deep forest green (#15291b)
    // 75% - Growing Tree: Fresh natural green (#2a4231)
    // 100% - Full Tree: Sky blue (#4a677d) with warm golden sunlight

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: document.body,
        start: "top top",
        end: "bottom bottom",
        scrub: 1,
      }
    });

    tl.to(bgRef.current, { backgroundColor: '#1c1612', ease: 'none', duration: 1 }) // Roots/Sprout
      .to(bgRef.current, { backgroundColor: '#15291b', ease: 'none', duration: 1 }) // Young Plant
      .to(bgRef.current, { backgroundColor: '#2a4231', ease: 'none', duration: 1 }) // Growing Tree
      .to(bgRef.current, { backgroundColor: '#4a677d', ease: 'none', duration: 1 }); // Fruits/Sky

    return () => {
      tl.kill();
    };
  }, []);

  return <div ref={bgRef} className={styles.dynamicBackground} />;
}
