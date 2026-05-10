import { useEffect, useState } from 'react';
import SectionHeading from '../SectionHeading.jsx';
import { apiUrl } from '../../api/client.js';
import styles from './DiningSection.module.css';

const fallbackDishes = [
  {
    id: 'f1',
    name: 'Heritage Thali',
    description: 'Seasonal flavours with artisan breads and house chutneys.',
    price: 1699,
    category: 'signature',
    image:
      'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=800&q=80',
  },
];

const fallbackPlans = [
  {
    id: 'p1',
    name: 'Chef’s Tasting Journey',
    description: 'Five refined courses with paired beverages.',
    price: 4499,
    highlights: ['Seasonal menu', 'Chef’s table', 'Dessert artistry'],
    image:
      'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80',
  },
];

function formatInr(n) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(n);
}

export default function DiningSection() {
  const [dishes, setDishes] = useState(fallbackDishes);
  const [plans, setPlans] = useState(fallbackPlans);

  useEffect(() => {
    const load = async () => {
      try {
        const API = import.meta.env.VITE_API_URL || 'http://localhost:5000';
        const [d, p] = await Promise.all([
          fetch(`${API}/api/menu/dishes`).then((r) => r.json()),
          fetch(`${API}/api/menu/plans`).then((r) => r.json()),
        ]);
        if (Array.isArray(d) && d.length) setDishes(d);
        if (Array.isArray(p) && p.length) setPlans(p);
      } catch {
        /* keep fallback */
      }
    };
    load();
  }, []);

  return (
    <section id="dining" className={styles.section}>
      <SectionHeading
        kicker="Dining"
        title="Fine Dining & Signature Experiences"
        subtitle="Menus evolve with the seasons—each plate composed as edible art, served in an atmosphere of warmth and refinement."
      />

      <div className={styles.split} data-reveal>
        <div className={styles.panel}>
          <h3 className={styles.panelTitle}>Restaurant Plans</h3>
          <p className={styles.panelText}>
            Curated journeys for celebrations, tastings, and intimate gatherings.
          </p>
          <div className={styles.planList}>
            {plans.map((plan) => (
              <article key={plan.id} className={styles.planCard}>
                <div className={styles.planImgWrap}>
                  <img
                    src={apiUrl(plan.image)}
                    alt={plan.name}
                    loading="lazy"
                    className={styles.planImg}
                  />
                </div>
                <div className={styles.planBody}>
                  <h4 className={styles.planName}>{plan.name}</h4>
                  <p className={styles.planDesc}>{plan.description}</p>
                  <ul className={styles.highlights}>
                    {(plan.highlights || []).slice(0, 4).map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                  <div className={styles.planPrice}>{formatInr(plan.price)}</div>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className={styles.panel}>
          <h3 className={styles.panelTitle}>Signature Dishes</h3>
          <p className={styles.panelText}>
            Artisan plates spotlighting regional bounty and contemporary technique.
          </p>
          <div className={styles.dishGrid}>
            {dishes.map((dish) => (
              <article key={dish.id} className={styles.dishCard}>
                <div className={styles.dishImgWrap}>
                  <img
                    src={apiUrl(dish.image)}
                    alt={dish.name}
                    loading="lazy"
                    className={styles.dishImg}
                  />
                </div>
                <div className={styles.dishBody}>
                  <span className={styles.cat}>
                    {dish.category ? dish.category.replace(/-/g, ' ') : ''}
                  </span>
                  <h4 className={styles.dishName}>{dish.name}</h4>
                  <p className={styles.dishDesc}>{dish.description}</p>
                  <div className={styles.dishPrice}>{formatInr(dish.price)}</div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
