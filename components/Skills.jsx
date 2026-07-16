'use client';

import { useEffect, useRef } from 'react';
import { ensureScrollTrigger } from './gsapConfig';
import styles from './Skills.module.css';

const SKILL_GROUPS = [
  {
    label: 'Languages',
    items: ['Java 11', 'Java 17', 'Java 21', 'JavaScript', 'SQL'],
  },
  {
    label: 'Backend frameworks',
    items: ['Spring Framework', 'Spring Boot', 'Spring MVC', 'Hibernate', 'JPA'],
  },
  {
    label: 'API development',
    items: [
      'RESTful APIs',
      'REST API Design',
      'JWT Authentication',
      'Role-Based Access Control',
      'Postman',
    ],
  },
  {
    label: 'Database',
    items: ['MySQL', 'JDBC', 'SQL', 'RDBMS', 'Database Design & Management'],
  },
  {
    label: 'Core Java concepts',
    items: [
      'OOP',
      'Data Structures',
      'Collections Framework',
      'Exception Handling',
      'Multithreading',
      'Generics',
      'Enums',
      'Annotations',
      'Serialization / Deserialization',
      'Immutability',
    ],
  },
  {
    label: 'Tools & version control',
    items: ['Git', 'GitHub', 'Maven', 'IntelliJ IDEA', 'Eclipse IDE', 'VS Code'],
  },
  {
    label: 'Practices',
    items: [
      'SDLC',
      'Object-Oriented Design',
      'Unit Testing',
      'Debugging',
      'Defect Resolution',
      'Problem Solving',
    ],
  },
  {
    label: 'Frontend (supporting)',
    items: ['React.js'],
  },
];

export default function Skills() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const { gsap } = ensureScrollTrigger();
    const ctx = gsap.context(() => {
      gsap.from(`.${styles.group}`, {
        opacity: 0,
        y: 30,
        duration: 0.8,
        ease: 'power3.out',
        stagger: 0.08,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="skills" ref={sectionRef} className={styles.section}>
      <div className={styles.inner}>
        <span className={styles.eyebrow}>// 02 — skills</span>
        <h2 className={styles.heading}>Toolkit</h2>

        <div className={styles.groupGrid}>
          {SKILL_GROUPS.map((group) => (
            <div key={group.label} className={styles.group}>
              <h3 className={styles.groupLabel}>{group.label}</h3>
              <div className={styles.chipRow}>
                {group.items.map((item) => (
                  <span key={item} className={styles.chip}>
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
