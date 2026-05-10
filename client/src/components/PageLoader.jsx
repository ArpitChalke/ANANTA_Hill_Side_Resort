import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import styles from './PageLoader.module.css';

export default function PageLoader({ onDone }) {
  const rootRef = useRef(null);
  const doneRef = useRef(false);
  const onDoneRef = useRef(onDone);
  onDoneRef.current = onDone;

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return undefined;

    const tl = gsap.timeline({
      defaults: { ease: 'power2.inOut' },
      onComplete: () => {
        if (doneRef.current) return;
        doneRef.current = true;
        onDoneRef.current?.();
      },
    });

    tl.fromTo(
      el.querySelector(`.${styles.logoMark}`),
      { opacity: 0, y: 16 },
      { opacity: 1, y: 0, duration: 1.1 }
    )
      .fromTo(
        el.querySelector(`.${styles.tagline}`),
        { opacity: 0, letterSpacing: '0.6em' },
        { opacity: 1, letterSpacing: '0.35em', duration: 1.4 },
        '-=0.6'
      )
      .fromTo(
        el.querySelector(`.${styles.line}`),
        { scaleX: 0, opacity: 0 },
        { scaleX: 1, opacity: 1, duration: 1 },
        '-=0.8'
      )
      .to(el, { opacity: 0, duration: 0.85, delay: 0.35 })
      .set(el, { display: 'none' });

    return () => tl.kill();
  }, []);

  return (
    <div ref={rootRef} className={styles.wrapper} aria-hidden>
      <div className={styles.inner}>
        <div className={styles.logoMark}>ANANTA</div>
        <div className={styles.tagline}>Hill Side Resort</div>
        <div className={styles.line} />
      </div>
    </div>
  );
}
