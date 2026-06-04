"use client";

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';
import styles from './Ecosystem.module.css';

export default function GrowingTreeSVG() {
  const containerRef = useRef(null);
  
  // Refs for SVG elements
  const seedRef = useRef(null);
  const rootGroupRef = useRef(null);
  const root1Ref = useRef(null);
  const root2Ref = useRef(null);
  const stemRef = useRef(null);
  
  const leavesSmallRef = useRef(null);
  const leafL1Ref = useRef(null);
  const leafR1Ref = useRef(null);
  
  const branchesRef = useRef(null);
  const branch1Ref = useRef(null);
  const branch2Ref = useRef(null);
  
  const leavesLargeRef = useRef(null);
  const fruitGroupRef = useRef(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    // Initial setups for path drawing
    const paths = [root1Ref.current, root2Ref.current, stemRef.current, branch1Ref.current, branch2Ref.current];
    paths.forEach(path => {
      const length = path.getTotalLength();
      gsap.set(path, { strokeDasharray: length, strokeDashoffset: length });
    });

    gsap.set([leavesSmallRef.current, leavesLargeRef.current, fruitGroupRef.current], { opacity: 0, scale: 0, transformOrigin: "center center" });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: document.body,
        start: "top top",
        end: "bottom bottom",
        scrub: 1,
      }
    });

    // We have 10 sections. 
    // Sec 1 (0-10%): Seed
    // Sec 2 (10-20%): Roots
    // Sec 3 (20-30%): Seed cracks, Stem starts
    // Sec 4 (30-40%): Sprout
    // Sec 5 (40-50%): Small leaves
    // Sec 6 (50-60%): Stem grows tall
    // Sec 7 (60-70%): Branches
    // Sec 8 (70-80%): Large Leaves
    // Sec 9 (80-90%): Tree flourishes
    // Sec 10 (90-100%): Fruits

    tl.addLabel("start")
      // Seed to Roots (0 -> 20%)
      .to(seedRef.current, { scale: 1.2, transformOrigin: "center", duration: 0.5 }, 0)
      .to(root1Ref.current, { strokeDashoffset: 0, duration: 1 }, 0.5)
      .to(root2Ref.current, { strokeDashoffset: 0, duration: 1 }, 0.5)
      
      // Sprout (20 -> 40%)
      .to(seedRef.current, { scale: 1.5, opacity: 0.5, duration: 1 }, 1.5)
      .to(stemRef.current, { strokeDashoffset: stemRef.current.getTotalLength() * 0.7, duration: 2 }, 1.5)
      
      // Small Leaves (40 -> 50%)
      .to(leavesSmallRef.current, { opacity: 1, scale: 1, duration: 1 }, 3)
      
      // Growing tall (50 -> 60%)
      .to(stemRef.current, { strokeDashoffset: 0, duration: 2 }, 4)
      
      // Branches (60 -> 70%)
      .to(branch1Ref.current, { strokeDashoffset: 0, duration: 1 }, 5.5)
      .to(branch2Ref.current, { strokeDashoffset: 0, duration: 1 }, 5.5)
      
      // Large Leaves / Canopy (70 -> 90%)
      .to(leavesLargeRef.current, { opacity: 1, scale: 1, duration: 2, ease: "back.out(1.5)" }, 6.5)
      
      // Fruits (90 -> 100%)
      .to(fruitGroupRef.current, { opacity: 1, scale: 1, duration: 1, stagger: 0.2, ease: "elastic.out(1, 0.5)" }, 8.5);

    return () => {
      tl.kill();
    };
  }, []);

  return (
    <div className={styles.treeContainer} ref={containerRef}>
      <svg viewBox="0 0 400 1000" className={styles.svg} preserveAspectRatio="xMidYMax meet">
        {/* Ground Line (Abstract) */}
        <line x1="50" y1="850" x2="350" y2="850" stroke="rgba(255,255,255,0.1)" strokeWidth="2" strokeDasharray="10 5" />
        
        {/* ROOTS */}
        <g ref={rootGroupRef}>
          <path ref={root1Ref} d="M200 850 C 180 880, 150 900, 120 950" fill="none" stroke="#6b513b" strokeWidth="8" strokeLinecap="round" />
          <path ref={root2Ref} d="M200 850 C 220 890, 260 920, 280 960" fill="none" stroke="#6b513b" strokeWidth="6" strokeLinecap="round" />
        </g>

        {/* TRUNK / STEM */}
        {/* Starts from bottom 850 up to 200 */}
        <path ref={stemRef} d="M200 850 C 195 700, 205 500, 200 200" fill="none" stroke="#87995e" strokeWidth="12" strokeLinecap="round" />

        {/* SEED */}
        <circle ref={seedRef} cx="200" cy="850" r="10" fill="#a87f54" />

        {/* SMALL LEAVES (Early Growth) */}
        <g ref={leavesSmallRef}>
          <path ref={leafL1Ref} d="M198 700 C 170 690, 160 710, 198 720" fill="#87995e" />
          <path ref={leafR1Ref} d="M202 650 C 240 640, 250 670, 202 680" fill="#87995e" />
        </g>

        {/* BRANCHES (Later Growth) */}
        <g ref={branchesRef}>
          <path ref={branch1Ref} d="M200 400 C 150 350, 100 320, 80 250" fill="none" stroke="#87995e" strokeWidth="8" strokeLinecap="round" />
          <path ref={branch2Ref} d="M202 300 C 260 250, 300 200, 320 150" fill="none" stroke="#87995e" strokeWidth="6" strokeLinecap="round" />
        </g>

        {/* LARGE LEAVES / CANOPY */}
        <g ref={leavesLargeRef}>
          {/* Main cluster */}
          <circle cx="200" cy="180" r="70" fill="#4d7c43" opacity="0.9"/>
          <circle cx="120" cy="220" r="50" fill="#5b944f" opacity="0.8"/>
          <circle cx="280" cy="150" r="60" fill="#5b944f" opacity="0.8"/>
          <circle cx="150" cy="120" r="55" fill="#67a659" opacity="0.9"/>
          <circle cx="250" cy="250" r="45" fill="#426b3a" opacity="0.9"/>
        </g>

        {/* FRUITS */}
        <g ref={fruitGroupRef}>
          <circle cx="180" cy="150" r="12" fill="#d4af37" />
          <circle cx="220" cy="200" r="10" fill="#d4af37" />
          <circle cx="110" cy="230" r="10" fill="#d4af37" />
          <circle cx="280" cy="130" r="14" fill="#d4af37" />
          <circle cx="260" cy="240" r="12" fill="#d4af37" />
        </g>
      </svg>
    </div>
  );
}
