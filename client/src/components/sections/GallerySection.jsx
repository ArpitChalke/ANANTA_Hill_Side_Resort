import { useState } from 'react';
import SectionHeading from '../SectionHeading.jsx';
import { galleryImages } from '../../data/gallery.js';
import styles from './GallerySection.module.css';

export default function GallerySection() {
  const [active, setActive] = useState(null);

  return (
    <section id="gallery" className={styles.section}>
      <SectionHeading
        kicker="Gallery"
        title="Immersive Visual Journey"
        subtitle="Suites, dining arcs, lounges, and architecture—bathed in warm light."
      />

      <div className={styles.masonry} data-reveal>
        {galleryImages.map((img) => (
          <button
            type="button"
            key={img.src}
            className={styles.tile}
            onClick={() => setActive(img)}
            aria-label={`Open ${img.alt}`}
          >
            <img src={img.src} alt={img.alt} loading="lazy" />
          </button>
        ))}
      </div>

      {active ? (
        <div
          className={styles.lightbox}
          role="dialog"
          aria-modal="true"
          onClick={() => setActive(null)}
          onKeyDown={(e) => e.key === 'Escape' && setActive(null)}
        >
          <button type="button" className={styles.close} aria-label="Close">
            ×
          </button>
          <img src={active.src} alt={active.alt} />
        </div>
      ) : null}
    </section>
  );
}
