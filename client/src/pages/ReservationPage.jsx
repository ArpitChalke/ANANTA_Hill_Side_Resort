import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import ReservationSection from '../components/sections/ReservationSection.jsx';
import styles from './ReservationPage.module.css';

export default function ReservationPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className={styles.page}>
      <nav className={styles.backBar} aria-label="Breadcrumb">
        <Link to="/" className={styles.backLink}>
          ← Back to home
        </Link>
      </nav>
      <ReservationSection />
    </div>
  );
}
