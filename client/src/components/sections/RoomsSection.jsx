import { Link } from 'react-router-dom';
import SectionHeading from '../SectionHeading.jsx';
import { rooms } from '../../data/rooms.js';
import { roomListingTypeToPreference } from '../../utils/booking.js';
import styles from './RoomsSection.module.css';

function formatInr(n) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(n);
}

export default function RoomsSection() {
  return (
    <section id="rooms" className={styles.section}>
      <SectionHeading
        kicker="Stay"
        title="Rooms & Suites"
        subtitle="Deluxe sanctuaries and premium suites designed for serenity, celebration, and restorative calm."
      />

      <div className={styles.grid} data-stagger>
        {rooms.map((room) => {
          const pref = roomListingTypeToPreference(room.type);
          const bookTo =
            pref !== ''
              ? `/reservation?room=${pref}`
              : '/reservation';

          return (
            <article key={room.id} className={styles.card} data-stagger-item>
              <div className={styles.imgWrap}>
                <img
                  className={styles.img}
                  src={room.image}
                  alt={room.name}
                  loading="lazy"
                />
                <div className={styles.overlay} aria-hidden />
              </div>
              <div className={styles.body}>
                <span className={styles.badge}>{room.type}</span>
                <h3 className={styles.title}>{room.name}</h3>
                <p className={styles.desc}>{room.description}</p>
                <div className={styles.amenities}>
                  {room.amenities.map((a) => (
                    <span key={a} className={styles.amenity}>
                      {a}
                    </span>
                  ))}
                </div>
                <div className={styles.priceRow}>
                  <div className={styles.price}>
                    <span>From</span>
                    {formatInr(room.price)}
                  </div>
                  <Link to={bookTo} className={styles.book}>
                    Book Now
                  </Link>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
