'use client';

import { useEffect, useRef } from 'react';
import { ensureScrollTrigger } from './gsapConfig';
import styles from './Experience.module.css';

const ROLES = [
  {
    title: 'Java Development Intern',
    org: 'Cognifyz Technologies (Remote)',
    period: 'May 2025 — June 2025',
    points: [
      'Developed and tested 3 Java applications — Temperature Converter, Palindrome Checker, Student Grade Calculator — applying OOP principles.',
      'Independent debugging and code review strengthened Java fundamentals.',
    ],
  },
  {
    title: 'Process Executive',
    org: 'Mahendra Next Wealth India Pvt. Ltd.',
    period: 'August 2023 — September 2024',
    points: [
      'Processed PO and Non-PO invoices in SAP, resolving vendor/purchase-order discrepancies while maintaining accurate records and status reporting.',
      'Experience directly applicable to client reporting and documentation in a services delivery role.',
    ],
  },
];

export default function Experience() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const { gsap } = ensureScrollTrigger();
    const ctx = gsap.context(() => {
      gsap.from(`.${styles.item}`, {
        opacity: 0,
        x: -30,
        duration: 0.9,
        ease: 'power3.out',
        stagger: 0.18,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="experience" ref={sectionRef} className={styles.section}>
      <div className={styles.inner}>
        <span className={styles.eyebrow}>// 04 — experience</span>
        <h2 className={styles.heading}>Where I&apos;ve worked</h2>

        <div className={styles.timeline}>
          {ROLES.map((role) => (
            <div key={role.title} className={styles.item}>
              <div className={styles.marker}>
                <span className={styles.dot} />
                <span className={styles.line} />
              </div>
              <div className={styles.content}>
                <span className={styles.period}>{role.period}</span>
                <h3 className={styles.roleTitle}>{role.title}</h3>
                <p className={styles.org}>{role.org}</p>
                <ul className={styles.points}>
                  {role.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
