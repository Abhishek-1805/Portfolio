'use client';

import { useEffect, useRef } from 'react';
import { ensureScrollTrigger } from './gsapConfig';
import styles from './BentoOverview.module.css';

const TOP_SKILLS = [
  { name: 'Java', level: 90 },
  { name: 'Spring Boot', level: 85 },
  { name: 'MySQL', level: 80 },
  { name: 'React.js', level: 75 },
  { name: 'JavaScript', level: 70 },
];

const FEATURED_PROJECTS = [
  {
    title: 'FreelanceHub',
    description: 'AI-powered freelance collaboration & team-matching platform.',
    tags: ['React', 'Spring Boot', 'MySQL'],
  },
  {
    title: 'Student Management System',
    description: 'Java desktop app for managing student records with full CRUD.',
    tags: ['Java', 'JDBC', 'MySQL'],
  },
];

const STATS = [
  { value: '2', label: 'Projects Built' },
  { value: '1+', label: 'Years Experience' },
  { value: '10+', label: 'REST Endpoints' },
  { value: '82.2%', label: 'MCA Score' },
];

function scrollTo(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
}

export default function BentoOverview() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const { gsap } = ensureScrollTrigger();
    const ctx = gsap.context(() => {
      gsap.from(`.${styles.card}`, {
        opacity: 0,
        y: 36,
        duration: 0.8,
        ease: 'power3.out',
        stagger: 0.1,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 82%',
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className={styles.section}>
      <div className={styles.grid}>
        {/* --- About Me card --- */}
        <div className={styles.card}>
          <div className={styles.cardHead}>
            <span className={`${styles.icon} ${styles.iconPink}`}>
              <UserIcon />
            </span>
            <h3 className={styles.cardTitle}>About Me</h3>
          </div>
          <p className={styles.cardText}>
            MCA graduate with hands-on experience across the full backend
            lifecycle — designing, building, debugging, and deploying RESTful
            services with Java and Spring Boot.
          </p>
          <button
            type="button"
            className={styles.cardLink}
            onClick={() => scrollTo('about')}
          >
            More About Me
            <ArrowIcon />
          </button>
        </div>

        {/* --- Skills card --- */}
        <div className={styles.card}>
          <div className={styles.cardHead}>
            <span className={`${styles.icon} ${styles.iconRed}`}>
              <BoltIcon />
            </span>
            <h3 className={styles.cardTitle}>Skills</h3>
            <button
              type="button"
              className={styles.viewAll}
              onClick={() => scrollTo('skills')}
            >
              View All
            </button>
          </div>
          <div className={styles.skillList}>
            {TOP_SKILLS.map((skill) => (
              <div key={skill.name} className={styles.skillRow}>
                <div className={styles.skillLabelRow}>
                  <span>{skill.name}</span>
                  <span>{skill.level}%</span>
                </div>
                <div className={styles.skillTrack}>
                  <span
                    className={styles.skillFill}
                    style={{ width: `${skill.level}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* --- Featured Projects card --- */}
        <div className={styles.card}>
          <div className={styles.cardHead}>
            <span className={`${styles.icon} ${styles.iconPurple}`}>
              <FolderIcon />
            </span>
            <h3 className={styles.cardTitle}>Featured Projects</h3>
            <button
              type="button"
              className={styles.viewAll}
              onClick={() => scrollTo('projects')}
            >
              View All
            </button>
          </div>
          <div className={styles.projectList}>
            {FEATURED_PROJECTS.map((project) => (
              <div key={project.title} className={styles.projectRow}>
                <div className={styles.projectThumb} aria-hidden="true" />
                <div className={styles.projectInfo}>
                  <h4>{project.title}</h4>
                  <p>{project.description}</p>
                  <div className={styles.projectTags}>
                    {project.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* --- Stats card --- */}
        <div className={`${styles.card} ${styles.statsCard}`}>
          {STATS.map((stat) => (
            <div key={stat.label} className={styles.statCell}>
              <span className={styles.statValue}>{stat.value}</span>
              <span className={styles.statLabel}>{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* --- inline icons --- */

function UserIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <circle cx="8" cy="5" r="2.6" stroke="currentColor" strokeWidth="1.3" />
      <path
        d="M2.5 14c.7-2.8 3-4 5.5-4s4.8 1.2 5.5 4"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
    </svg>
  );
}

function BoltIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
      <path d="M9 1 3 9h3.5L6 15l6.5-8.5H9L9 1Z" />
    </svg>
  );
}

function FolderIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <path
        d="M2 4.5c0-.55.45-1 1-1h3l1.2 1.5H13c.55 0 1 .45 1 1v6c0 .55-.45 1-1 1H3c-.55 0-1-.45-1-1v-7.5Z"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
      <path
        d="M3 8H13M13 8L9 4M13 8L9 12"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
