import { Link } from 'react-router-dom';
import SectionHeading from '../SectionHeading.jsx';
import { offers } from '../../data/offers.js';
import styles from './OffersSection.module.css';

const bg = [
  'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=900&q=80',
  'https://images.unsplash.com/photo-1519741497674-611481863552?w=900&q=80',
  'https://images.unsplash.com/photo-1540541338287-41700207dee6?w=900&q=80',
];

export default function OffersSection() {
  return (
    <section id="offers" className={styles.section}>
      <SectionHeading
        kicker="Offers"
        title="Seasonal Indulgences"
        subtitle="Thoughtfully composed packages for honeymoons, weekends, and milestone gatherings."
      />

      <div className={styles.grid} data-stagger>
        {offers.map((o, i) => (
          <article
            key={o.title}
            className={styles.card}
            style={{ backgroundImage: `url(${bg[i % bg.length]})` }}
            data-stagger-item
          >
            <div className={styles.inner}>
              <h3 className={styles.title}>{o.title}</h3>
              <p className={styles.subtitle}>{o.subtitle}</p>
              <p className={styles.desc}>{o.description}</p>
              <Link to="/reservation" className={styles.cta}>
                {o.cta}
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
