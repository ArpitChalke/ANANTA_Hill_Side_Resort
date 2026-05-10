import { FaInstagram, FaFacebookF, FaPhoneAlt } from 'react-icons/fa';
import { MdOutlineEmail } from 'react-icons/md';
import SectionHeading from '../SectionHeading.jsx';
import styles from './ContactSection.module.css';

/** Replace embed src with “Share → Embed a map” from your Google Maps listing */
const MAP_EMBED_SRC =
  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d30261.5!2d73.7!3d19.2!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTnCsDEyJzAwLjAiTiA3M8KwNDInMDAuMCJF!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin';

export default function ContactSection() {
  return (
    <section id="contact" className={styles.section}>
      <SectionHeading
        kicker="Visit"
        title="Contact & Location"
        subtitle="We welcome you to ANANTA Hill Side Resort—reach us for reservations and bespoke celebrations."
      />

      <div className={styles.grid} data-reveal>
        <div className={styles.card}>
          <h3>Reservations & concierge</h3>
          <div className={styles.row}>
            <strong>Address</strong>
            Hillside Estate Road, Scenic Valley Region — update with your exact pin from Google Maps.
          </div>
          <div className={styles.row}>
            <strong>Phone</strong>
            <a href="tel:+919000000000">+91 90000 00000</a>
          </div>
          <div className={styles.row}>
            <strong>Email</strong>
            <a href="mailto:stay@anantaresort.example">stay@anantaresort.example</a>
          </div>
          <div className={styles.social}>
            <a href="https://instagram.com" aria-label="Instagram" target="_blank" rel="noreferrer">
              <FaInstagram />
            </a>
            <a href="https://facebook.com" aria-label="Facebook" target="_blank" rel="noreferrer">
              <FaFacebookF />
            </a>
            <a href="tel:+919000000000" aria-label="Call">
              <FaPhoneAlt />
            </a>
            <a href="mailto:stay@anantaresort.example" aria-label="Email">
              <MdOutlineEmail />
            </a>
          </div>
        </div>

        <div className={styles.map}>
          <iframe
            title="Resort location map"
            src={MAP_EMBED_SRC}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      </div>
    </section>
  );
}
