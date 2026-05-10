import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import SectionHeading from '../SectionHeading.jsx';
import { testimonials } from '../../data/testimonials.js';
import styles from './TestimonialsSection.module.css';

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className={styles.section}>
      <SectionHeading
        kicker="Voices"
        title="Guest Testimonials"
        subtitle="Stories of memorable stays, celebrated milestones, and heartfelt hospitality."
      />

      <div className={styles.sliderWrap} data-reveal>
        <Swiper
          modules={[Autoplay, Pagination]}
          autoplay={{ delay: 5200, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          loop
          speed={900}
        >
          {testimonials.map((t) => (
            <SwiperSlide key={t.id}>
              <div className={styles.slide}>
                <div className={styles.quote} aria-hidden>
                  “
                </div>
                <p className={styles.text}>{t.text}</p>
                <div className={styles.meta}>
                  <img className={styles.avatar} src={t.image} alt="" loading="lazy" />
                  <div>
                    <p className={styles.name}>{t.name}</p>
                    <p className={styles.place}>{t.place}</p>
                    <div className={styles.stars} aria-label={`${t.rating} stars`}>
                      {'★'.repeat(t.rating)}
                    </div>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
