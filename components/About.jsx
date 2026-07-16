'use client';

import { useEffect, useRef } from 'react';
import { ensureScrollTrigger } from './gsapConfig';
import styles from './About.module.css';

const STATS = [
  { value: '11/17/21', label: 'Java versions worked with' },
  { value: '10+', label: 'REST endpoints built & tested' },
  { value: '4', label: 'Core modules shipped in FreelanceHub' },
  { value: '82.2%', label: 'MCA aggregate score' },
];

export default function About() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const { gsap } = ensureScrollTrigger();
    const ctx = gsap.context(() => {
      gsap.from(`.${styles.reveal}`, {
        opacity: 0,
        y: 40,
        duration: 0.9,
        ease: 'power3.out',
        stagger: 0.12,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="about" ref={sectionRef} className={styles.section}>
      <div className={styles.inner}>
        <div className={styles.header}>
          <span className={`${styles.eyebrow} ${styles.reveal}`}>
            // 01 — about
          </span>
          <h2 className={`${styles.heading} ${styles.reveal}`}>
            Backend systems,
            <br />
            built with intent.
          </h2>
        </div>

        <p className={`${styles.summary} ${styles.reveal}`}>
          Java Developer (MCA, 2026) with hands-on experience across Java
          11/17/21, Spring Boot, and Spring MVC, building and troubleshooting
          RESTful backend services. Comfortable across the full development
          lifecycle — designing solutions, debugging and fixing defects,
          integration testing with Postman, and deploying working systems.
          Solid grounding in OOP, Data Structures, Collections, Exception
          Handling, and Multithreading. Prior enterprise experience in
          SAP-based Accounts Payable supports client communication, status
          reporting, and documentation.
        </p>

        <div className={styles.statGrid}>
          {STATS.map((stat) => (
            <div key={stat.label} className={`${styles.statCard} ${styles.reveal}`}>
              <span className={styles.statValue}>{stat.value}</span>
              <span className={styles.statLabel}>{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
