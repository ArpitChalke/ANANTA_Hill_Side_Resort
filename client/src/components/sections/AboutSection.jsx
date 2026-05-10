import SectionHeading from '../SectionHeading.jsx';
import styles from './AboutSection.module.css';

const imgMain =
  'https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=600&q=80';
const imgAccent =
  'https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=600&q=80';

export default function AboutSection() {
  return (
    <section id="about" className={styles.section}>
      <SectionHeading
        kicker="Our Story"
        // title="Royal Hospitality, Rewritten for Today"
        title="अतिथि देवो भव"
        subtitle="From sunrise rituals overlooking the valley to candlelit dinners—every detail channels grace, warmth, and prestige."
      />

      <div className={styles.grid} data-reveal>
        <div className={styles.visual}>
          <div className={styles.frame}>
            <img
              className={styles.imgMain}
              src={imgMain}
              alt="Elegant suite interior"
              loading="lazy"
            />
          </div>
          <img
            className={styles.imgAccent}
            src={imgAccent}
            alt="Deluxe room detail"
            loading="lazy"
          />
        </div>

        <div className={styles.copy}>
          <p className={styles.lede}>
            ANANTA Hill Side Resort celebrates the Sanskrit ethos{' '}
            <em>अतिथि देवो भव</em>—the guest is divine. Our boutique rooms,
            river-adjacent calm, and forested horizons frame a hospitality story
            rooted in tradition and elevated through contemporary finesse.
          </p>
          <p className={styles.lede}>
            Our kitchens honour seasonal abundance with chef-led artistry; our
            lounges invite slow conversations; our team choreographs seamless stays
            so you experience comfort, exclusivity, and cinematic calm.
          </p>

          <div className={styles.stats} data-stagger>
            <div className={styles.stat} data-stagger-item>
              <div className={styles.statNum}>15+</div>
              <div className={styles.statLabel}>Years of craft</div>
            </div>
            <div className={styles.stat} data-stagger-item>
              <div className={styles.statNum}>50+</div>
              <div className={styles.statLabel}>Signature moments</div>
            </div>
            <div className={styles.stat} data-stagger-item>
              <div className={styles.statNum}>24/7</div>
              <div className={styles.statLabel}>Attentive care</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
