import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { IoClose } from 'react-icons/io5';
import styles from './MobileNav.module.css';

export default function MobileNav({ links, isOpen, onClose }) {
  const rootRef = useRef(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;

    const overlay = root;
    const items = root.querySelectorAll(`.${styles.link}`);
    const note = root.querySelector(`.${styles.footerNote}`);

    if (isOpen) {
      overlay.style.visibility = 'visible';
      gsap.set(overlay, { pointerEvents: 'auto' });
      gsap.fromTo(
        overlay,
        { opacity: 0 },
        { opacity: 1, duration: 0.55, ease: 'power2.out' }
      );
      gsap.fromTo(
        items,
        { opacity: 0, y: 28 },
        {
          opacity: 1,
          y: 0,
          duration: 0.85,
          stagger: 0.1,
          ease: 'power3.out',
          delay: 0.12,
        }
      );
      gsap.fromTo(
        note,
        { opacity: 0, y: 12 },
        { opacity: 1, y: 0, duration: 0.7, ease: 'power2.out', delay: 0.35 }
      );
    } else {
      gsap.to(overlay, {
        opacity: 0,
        duration: 0.4,
        ease: 'power2.in',
        onComplete: () => {
          overlay.style.visibility = 'hidden';
          gsap.set(overlay, { pointerEvents: 'none' });
        },
      });
    }

    return undefined;
  }, [isOpen]);

  return (
    <div
      ref={rootRef}
      className={`${styles.overlay} ${isOpen ? styles.overlayOpen : ''}`}
      aria-hidden={!isOpen}
    >
      <button type="button" className={styles.closeBtn} onClick={onClose} aria-label="Close menu">
        <IoClose size={26} />
      </button>
      <nav className={styles.links} aria-label="Mobile primary">
        {links.map((l) => (
          <a
            key={l.href}
            href={l.href}
            className={styles.link}
            onClick={onClose}
          >
            {l.label}
          </a>
        ))}
      </nav>
      <p className={styles.footerNote}>अतिथि देवो भव · Guest is Divine</p>
    </div>
  );
}
