'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import styles from './IntroLoader.module.css';

const NAME_LETTERS = 'ABHISHEK'.split('');

export default function IntroLoader() {
  const [visible, setVisible] = useState(true);
  const overlayRef = useRef(null);
  const welcomeRef = useRef(null);
  const nameGroupRef = useRef(null);
  const subRef = useRef(null);
  const taglineRef = useRef(null);
  const iconsRef = useRef(null);
  const exploreRef = useRef(null);
  const chevronRef = useRef(null);
  const ringRef = useRef(null);
  const burstRef = useRef(null);
  const bracketLeftRef = useRef(null);
  const bracketRightRef = useRef(null);
  const dismissedRef = useRef(false);

  useEffect(() => {
    if (!visible) return undefined;

    document.body.style.overflow = 'hidden';

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    function dismiss() {
      if (dismissedRef.current) return;
      dismissedRef.current = true;
      gsap.to(overlayRef.current, {
        opacity: 0,
        scale: 1.08,
        filter: 'blur(8px)',
        duration: 0.45,
        ease: 'power2.in',
        onComplete: () => {
          document.body.style.overflow = '';
          setVisible(false);
        },
      });
    }

    if (prefersReducedMotion) {
      const t = setTimeout(dismiss, 1100);
      return () => clearTimeout(t);
    }

    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

    tl.fromTo(
      welcomeRef.current,
      { opacity: 0, y: 10, scale: 0.9 },
      { opacity: 1, y: 0, scale: 1, duration: 0.4 }
    )
      .fromTo(
        ringRef.current,
        { opacity: 0, scale: 0.6 },
        { opacity: 1, scale: 1, duration: 0.6, ease: 'power2.out' },
        '-=0.15'
      )
      .fromTo(
        [bracketLeftRef.current, bracketRightRef.current],
        { opacity: 0, scaleY: 0.3 },
        { opacity: 1, scaleY: 1, duration: 0.4 },
        '-=0.3'
      )
      .fromTo(
        nameGroupRef.current,
        { rotateY: -32, opacity: 0 },
        { rotateY: 0, opacity: 1, duration: 0.5, ease: 'power3.out' },
        '-=0.35'
      )
      .fromTo(
        `.${styles.letter}`,
        { opacity: 0, rotateX: -100, y: 34, transformPerspective: 600 },
        {
          opacity: 1,
          rotateX: 0,
          y: 0,
          duration: 0.5,
          stagger: 0.032,
          ease: 'back.out(2.2)',
        },
        '-=0.4'
      )
      .fromTo(
        burstRef.current,
        { opacity: 0.9, scale: 0.2 },
        { opacity: 0, scale: 1.6, duration: 0.55, ease: 'power2.out' },
        '-=0.2'
      )
      .fromTo(
        subRef.current,
        { opacity: 0, y: 10 },
        { opacity: 1, y: 0, duration: 0.35 },
        '-=0.25'
      )
      .fromTo(
        taglineRef.current,
        { opacity: 0, y: 10 },
        { opacity: 1, y: 0, duration: 0.35 },
        '-=0.1'
      )
      .fromTo(
        `.${styles.iconChip}`,
        { opacity: 0, y: 8, scale: 0.7 },
        { opacity: 1, y: 0, scale: 1, duration: 0.3, stagger: 0.05 },
        '-=0.15'
      )
      .fromTo(
        exploreRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.3 },
        '-=0.05'
      )
      .fromTo(
        chevronRef.current,
        { opacity: 0, y: -6 },
        { opacity: 1, y: 0, duration: 0.3 },
        '-=0.2'
      )
      .add(dismiss, '+=0.55');

    return () => {
      tl.kill();
    };
  }, [visible]);

  if (!visible) return null;

  return (
    <div ref={overlayRef} className={styles.overlay}>
      <div className={styles.dotGridTL} aria-hidden="true" />
      <div className={styles.dotGridTR} aria-hidden="true" />
      <div className={styles.ribbonA} aria-hidden="true" />
      <div className={styles.ribbonB} aria-hidden="true" />
      <span className={styles.cornerIcon} aria-hidden="true">{'</>'}</span>
      <span className={styles.menuIcon} aria-hidden="true">
        <i /><i /><i />
      </span>

      <div className={styles.neonGlowA} aria-hidden="true" />
      <div className={styles.neonGlowB} aria-hidden="true" />
      <div className={styles.neonGlowC} aria-hidden="true" />
      <div className={styles.sun} aria-hidden="true" />
      <div className={styles.grid} aria-hidden="true" />

      <div className={styles.content}>
        <div ref={ringRef} className={styles.ring} aria-hidden="true" />
        <div ref={burstRef} className={styles.burst} aria-hidden="true" />

        <p ref={welcomeRef} className={styles.welcome}>
          Welcome to
        </p>

        <div className={styles.nameRow}>
          <span ref={bracketLeftRef} className={styles.bracketLeft} aria-hidden="true" />
          <div className={styles.perspectiveStage}>
            <h1 ref={nameGroupRef} className={styles.name}>
              {NAME_LETTERS.map((letter, i) => (
                <span key={`${letter}-${i}`} className={styles.letter}>
                  {letter}
                </span>
              ))}
            </h1>
          </div>
          <span ref={bracketRightRef} className={styles.bracketRight} aria-hidden="true" />
        </div>

        <p ref={subRef} className={styles.subtitle}>
          Portfolio
        </p>

        <p ref={taglineRef} className={styles.tagline}>
          Crafting <span className={styles.tagPink}>Code</span>. Designing{' '}
          <span className={styles.tagPurple}>Solutions</span>. Building{' '}
          <span className={styles.tagBlue}>Tomorrow</span>.
        </p>

        <div ref={iconsRef} className={styles.iconRow}>
          <span className={styles.iconChip}><CodeIcon /></span>
          <span className={styles.iconDivider} />
          <span className={styles.iconChip}><LaptopIcon /></span>
          <span className={styles.iconDivider} />
          <span className={styles.iconChip}><DbIcon /></span>
          <span className={styles.iconDivider} />
          <span className={styles.iconChip}><GearIcon /></span>
          <span className={styles.iconDivider} />
          <span className={styles.iconChip}><RocketIcon /></span>
        </div>

        <p ref={exploreRef} className={styles.explore}>
          Explore <span className={styles.dot} /> Discover{' '}
          <span className={styles.dot} /> Experience
        </p>

        <div ref={chevronRef} className={styles.chevron} aria-hidden="true">
          <ChevronIcon />
        </div>
      </div>
    </div>
  );
}

function CodeIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <path d="M5.5 3.5 1.5 8l4 4.5M10.5 3.5l4 4.5-4 4.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
function LaptopIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <rect x="2.5" y="3" width="11" height="7" rx="1" stroke="currentColor" strokeWidth="1.2" />
      <path d="M1 13h14" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}
function DbIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <ellipse cx="8" cy="3.6" rx="5" ry="1.8" stroke="currentColor" strokeWidth="1.1" />
      <path d="M3 3.6v8.8c0 1 2.24 1.8 5 1.8s5-.8 5-1.8V3.6" stroke="currentColor" strokeWidth="1.1" />
    </svg>
  );
}
function GearIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <circle cx="8" cy="8" r="2.4" stroke="currentColor" strokeWidth="1.2" />
      <path d="M8 1.6v1.6M8 12.8v1.6M14.4 8h-1.6M3.2 8H1.6M12.5 3.5l-1.1 1.1M4.6 11.4l-1.1 1.1M12.5 12.5l-1.1-1.1M4.6 4.6 3.5 3.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}
function RocketIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <path d="M8 1.5c2 1.4 3 4 3 6.5l-3 3-3-3c0-2.5 1-5.1 3-6.5Z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" />
      <circle cx="8" cy="7" r="1" fill="currentColor" />
      <path d="M5.5 10.5 4 14M10.5 10.5 12 14" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}
function ChevronIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 16 16" fill="none">
      <path d="M3 6l5 5 5-5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
