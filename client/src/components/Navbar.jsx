import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { HiOutlineMenuAlt3 } from 'react-icons/hi';
import styles from './Navbar.module.css';

const links = [
  { href: '/#home', label: 'Home' },
  { href: '/#about', label: 'About' },
  { href: '/#rooms', label: 'Rooms & Suites' },
  // { href: '/#dining', label: 'Dining' },
  { href: '/#services', label: 'Services' },
  // { href: '/#gallery', label: 'Gallery' },
  // { href: '/#experience', label: 'Experience' },
  { href: '/#testimonials', label: 'Testimonials' },
  // { href: '/reservation', label: 'Reservations' },
  { href: '/#contact', label: 'Contact' },
];

export default function Navbar({ onOpenMenu }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`${styles.header} ${scrolled ? styles.headerScrolled : ''}`}
    >
      <div className={styles.inner}>
        <Link to="/" className={styles.brand}>
          <span className={styles.brandName}>ANANTA</span>
          <span className={styles.brandSub}>Hill Side Resort</span>
        </Link>

        <nav className={styles.nav} aria-label="Primary">
          {links.map((l) => (
            <a key={l.href} href={l.href} className={styles.link}>
              {l.label}
            </a>
          ))}
        </nav>

        <div className={styles.ctaGroup}>
          <Link to="/reservation" className={styles.cta}>
            Reserve
          </Link>
        </div>

        <button
          type="button"
          className={styles.menuBtn}
          aria-label="Open menu"
          onClick={onOpenMenu}
        >
          <HiOutlineMenuAlt3 size={22} />
        </button>
      </div>
    </header>
  );
}

export { links };
