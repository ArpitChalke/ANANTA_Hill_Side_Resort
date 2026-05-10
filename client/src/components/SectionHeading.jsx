import styles from './SectionHeading.module.css';

export default function SectionHeading({ kicker, title, subtitle }) {
  return (
    <header className={styles.wrap} data-reveal>
      {kicker ? <p className={styles.kicker}>{kicker}</p> : null}
      <h2 className={styles.title}>{title}</h2>
      <div className={styles.divider} aria-hidden />
      {subtitle ? <p className={styles.subtitle}>{subtitle}</p> : null}
    </header>
  );
}
