import { useEffect, useRef, useState } from 'react';
import { Outlet } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navbar, { links } from '../components/Navbar.jsx';
import MobileNav from '../components/MobileNav.jsx';
import Footer from '../components/Footer.jsx';
import ScrollProgress from '../components/ScrollProgress.jsx';
import FloatingParticles from '../components/FloatingParticles.jsx';
import { useLenis } from '../hooks/useLenis.js';
import { useReveal } from '../hooks/useReveal.js';

gsap.registerPlugin(ScrollTrigger);

export default function MainLayout() {
  const [menuOpen, setMenuOpen] = useState(false);
  const mainRef = useRef(null);

  useLenis();
  useReveal(mainRef, []);

  useEffect(() => {
    const id = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => cancelAnimationFrame(id);
  }, []);

  return (
    <>
      <Navbar onOpenMenu={() => setMenuOpen(true)} />
      <MobileNav links={links} isOpen={menuOpen} onClose={() => setMenuOpen(false)} />
      <ScrollProgress />
      <FloatingParticles />
      <main ref={mainRef}>
        <Outlet />
      </main>
      <Footer />
    </>
  );
}
