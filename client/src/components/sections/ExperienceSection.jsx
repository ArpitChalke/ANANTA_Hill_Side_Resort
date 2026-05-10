import SectionHeading from '../SectionHeading.jsx';
import styles from './ExperienceSection.module.css';

const riverForest =
  'https://images.unsplash.com/photo-1500375592092-40eb2168fd21?w=1200&q=80';

export default function ExperienceSection() {
  return (
    <section id="experience" className={styles.section}>
      <SectionHeading
        kicker="Experience"
        title="River Whispers & Forest Light"
        subtitle="Nature frames every chapter of your stay—morning mist on the river, golden hour over the canopy, and evenings wrapped in quiet luxury."
      />

      <div className={styles.wrap} data-reveal>
        <div className={styles.visual}>
          <img
            className={styles.heroImg}
            src={riverForest}
            alt="River and forest landscape near the resort"
            loading="lazy"
          />
          <span className={styles.dots} aria-hidden />
        </div>

        <div className={styles.blocks} data-stagger>
          <article className={styles.block} data-stagger-item>
            <h3>Guest experiences</h3>
            <p>
              Private picnics, curated heritage walks, and chef-hosted tastings—each
              crafted to slow time down.
            </p>
          </article>
          <article className={styles.block} data-stagger-item>
            <h3>Culinary excellence</h3>
            <p>
              Farm-forward ingredients, classical technique, and intuitive service in
              an atmosphere that glows with hospitality.
            </p>
          </article>
          <article className={styles.block} data-stagger-item>
            <h3>Relaxation & wellness</h3>
            <p>
              Lounge terraces, restorative baths, and serene outlooks designed for
              deep unwinding.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}
