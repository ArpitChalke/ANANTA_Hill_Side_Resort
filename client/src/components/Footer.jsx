import { FaInstagram, FaFacebookF } from 'react-icons/fa';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div>
          <span className={styles.brandName}>ANANTA</span>
          <span className={styles.brandSub}>Hill Side Resort</span>
          <p className={styles.lede}>
            A cinematic hillside sanctuary where royal hospitality meets timeless
            culinary elegance—crafted for discerning travellers.
          </p>
        </div>

        <div>
          <p className={styles.colTitle}>Explore</p>
          <div className={styles.colLinks}>
            <a href="#rooms">Rooms & Suites</a>
            <a href="#dining">Dining</a>
            <a href="#gallery">Gallery</a>
            <a href="#offers">Offers</a>
          </div>
        </div>

        <div>
          <p className={styles.colTitle}>Hours</p>
          <p className={styles.contactLine}>Front desk: 24 hours</p>
          <p className={styles.contactLine}>Restaurant: 12:00 – 23:00</p>
          <p className={styles.contactLine}>Breakfast: 07:30 – 10:30</p>
        </div>

        <div>
          <p className={styles.colTitle}>Stay in touch</p>
          <div className={styles.newsletter}>
            <div className={styles.inputRow}>
              <input type="email" placeholder="Email address" aria-label="Email" />
              <button type="button">Join</button>
            </div>
            <div className={styles.social}>
              <a href="https://instagram.com" aria-label="Instagram" target="_blank" rel="noreferrer">
                <FaInstagram />
              </a>
              <a href="https://facebook.com" aria-label="Facebook" target="_blank" rel="noreferrer">
                <FaFacebookF />
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className={styles.bottom}>
        <span>© {new Date().getFullYear()} ANANTA Hill Side Resort. All rights reserved.</span>
        <span>Crafted with reverence for hospitality.</span>
      </div>
    </footer>
  );
}
