'use client';

import { useEffect, useState } from 'react';
import styles from './Nav.module.css';

const LINKS = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#experience', label: 'Experience' },
  { href: '#contact', label: 'Contact' },
];

export default function Nav() {
  const [active, setActive] = useState('#home');
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 40);
      const doc = document.documentElement;
      const scrollable = doc.scrollHeight - doc.clientHeight;
      setProgress(scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0);
    }
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  function handleClick(e, href) {
    e.preventDefault();
    setActive(href);
    setMenuOpen(false);
    if (href === '#home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  }

  return (
    <nav className={`${styles.nav} ${scrolled ? styles.navScrolled : ''}`}>
      <div className={styles.progressTrack}>
        <span
          className={styles.progressFill}
          style={{ width: `${progress}%` }}
        />
      </div>

      <a
        href="#home"
        className={styles.logo}
        onClick={(e) => handleClick(e, '#home')}
      >
        <span className={styles.logoMark}>
          AS
          <span className={styles.logoMarkGlow} aria-hidden="true" />
        </span>
        <span className={styles.logoName}>Abhishek S</span>
      </a>

      <ul className={styles.links}>
        {LINKS.map((link) => (
          <li key={link.href}>
            <a
              href={link.href}
              className={`${styles.link} ${
                active === link.href ? styles.linkActive : ''
              }`}
              onClick={(e) => handleClick(e, link.href)}
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>

      <div className={styles.rightGroup}>
        <a className={styles.cta} href="/Abhishek_S_Resume.pdf" download>
          <DownloadIcon />
          <span>Download CV</span>
        </a>

        <button
          type="button"
          className={`${styles.menuToggle} ${
            menuOpen ? styles.menuToggleOpen : ''
          }`}
          onClick={() => setMenuOpen((v) => !v)}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      <div
        className={`${styles.mobileMenu} ${
          menuOpen ? styles.mobileMenuOpen : ''
        }`}
      >
        {LINKS.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className={`${styles.mobileLink} ${
              active === link.href ? styles.linkActive : ''
            }`}
            onClick={(e) => handleClick(e, link.href)}
          >
            {link.label}
          </a>
        ))}
      </div>
    </nav>
  );
}

function DownloadIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
      <path
        d="M8 2V10.5M8 10.5L4.5 7M8 10.5L11.5 7"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M2.5 12.5V13.2C2.5 13.9 3.07 14.5 3.8 14.5H12.2C12.93 14.5 13.5 13.9 13.5 13.2V12.5"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
