import SectionHeading from '../SectionHeading.jsx';
import { services } from '../../data/services.js';
import styles from './ServicesSection.module.css';

export default function ServicesSection() {
  return (
    <section id="services" className={styles.section}>
      <SectionHeading
        kicker="Facilities"
        title="Services & Amenities"
        subtitle="Everything curated for seamless stays—from celebrations to quiet rejuvenation."
      />

      <div className={styles.grid} data-stagger>
        {services.map(({ icon: Icon, title, text }) => (
          <article key={title} className={styles.card} data-stagger-item>
            <div className={styles.icon}>
              <Icon size={22} />
            </div>
            <h3 className={styles.title}>{title}</h3>
            <p className={styles.text}>{text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
