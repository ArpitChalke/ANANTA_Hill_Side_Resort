import styles from './FloatingParticles.module.css';

export default function FloatingParticles() {
  return (
    <div className={styles.wrap} aria-hidden>
      {Array.from({ length: 5 }).map((_, i) => (
        <span key={i} className={styles.particle} />
      ))}
    </div>
  );
}
