import DynamicBackground from './DynamicBackground';
import GrowingTreeSVG from './GrowingTreeSVG';
import ParticleSystem from './ParticleSystem';
import styles from './Ecosystem.module.css';

export default function Ecosystem() {
  return (
    <div className={styles.ecosystemWrapper}>
      <DynamicBackground />
      <ParticleSystem />
      <GrowingTreeSVG />
    </div>
  );
}
