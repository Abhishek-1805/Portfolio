'use client';

import { useEffect, useRef } from 'react';
import { ensureScrollTrigger } from './gsapConfig';
import styles from './Education.module.css';

const EDUCATION = [
  {
    degree: 'MCA — Master of Computer Applications',
    org: 'K.S.R. College of Engineering, Anna University',
    period: '2024 — 2026',
    score: '82.2%',
  },
  {
    degree: 'B.Sc. Physics',
    org: 'Muthayammal Arts and Science College, Periyar University',
    period: '2020 — 2023',
    score: '74%',
  },
];

const CERTIFICATIONS = [
  {
    title: 'Master Java, Spring Boot, Spring Security, Spring AI, Docker & Microservices',
    org: 'Udemy (Telusko)',
    status: 'In progress — exp. Sept 2026',
  },
];

export default function Education() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const { gsap } = ensureScrollTrigger();
    const ctx = gsap.context(() => {
      gsap.from(`.${styles.card}`, {
        opacity: 0,
        y: 30,
        duration: 0.8,
        ease: 'power3.out',
        stagger: 0.1,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="education" ref={sectionRef} className={styles.section}>
      <div className={styles.inner}>
        <span className={styles.eyebrow}>// 05 — education &amp; certifications</span>
        <h2 className={styles.heading}>Foundation</h2>

        <div className={styles.columns}>
          <div>
            <h3 className={styles.columnLabel}>Education</h3>
            <div className={styles.cardStack}>
              {EDUCATION.map((edu) => (
                <div key={edu.degree} className={styles.card}>
                  <span className={styles.period}>{edu.period}</span>
                  <h4 className={styles.degree}>{edu.degree}</h4>
                  <p className={styles.org}>{edu.org}</p>
                  <span className={styles.score}>{edu.score}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className={styles.columnLabel}>Certifications</h3>
            <div className={styles.cardStack}>
              {CERTIFICATIONS.map((cert) => (
                <div key={cert.title} className={styles.card}>
                  <span className={styles.status}>{cert.status}</span>
                  <h4 className={styles.degree}>{cert.title}</h4>
                  <p className={styles.org}>{cert.org}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
