import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import styles from './HeroSection.module.css';

gsap.registerPlugin(ScrollTrigger);

const heroImage =
  'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1920&q=85';

export default function HeroSection() {
  const sectionRef = useRef(null);
  const bgRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    const bg = bgRef.current;
    if (!section || !bg) return undefined;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      tl.fromTo(
        `.${styles.sanskrit}`,
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 1.35 }
      )
        .fromTo(
          `.${styles.tagline}`,
          { opacity: 0, y: 24 },
          { opacity: 1, y: 0, duration: 1.1 },
          '-=0.85'
        )
        .fromTo(
          `.${styles.sub}`,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 1.05 },
          '-=0.7'
        )
        .fromTo(
          `.${styles.ctaRow} a`,
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.85, stagger: 0.12 },
          '-=0.55'
        );

      gsap.to(bg, {
        scale: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="home" className={styles.section}>
      <div
        ref={bgRef}
        className={styles.bg}
        style={{ backgroundImage: `url(${heroImage})` }}
        role="img"
        aria-label="Luxury resort hillside"
      />
      <div className={styles.overlay} />
      <div className={styles.grain} />
      <span className={styles.floatingLine} />
      <span className={styles.floatingLine} />

      <div className={styles.content}>
        {/* <h1 className={styles.sanskrit}>अतिथि देवो भव</h1> */}
        <h1 className={styles.sanskrit}>ANANTA Hill Side Resort</h1>
        <p className={styles.tagline}>Where Luxury Stay Meets Timeless Culinary Elegance</p>
        <p className={styles.sub}>
          Welcome to ANANTA Hill Side Resort—an elevated sanctuary of royal dining,
          boutique suites, and serene river & forest vistas.
        </p>
        <div className={styles.ctaRow}>
          <a href="/#rooms" className={styles.btnPrimary}>
            Explore Rooms
          </a>
          <Link to="/reservation" className={styles.btnGhost}>
            Reserve a Table
          </Link>
        </div>
        <p className={styles.scrollHint}>Scroll to discover</p>
      </div>
    </section>
  );
}
