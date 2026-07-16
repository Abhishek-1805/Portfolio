'use client';

import { useEffect, useRef } from 'react';
import { ensureScrollTrigger } from './gsapConfig';
import styles from './Projects.module.css';

const PROJECTS = [
  {
    featured: true,
    title: 'FreelanceHub',
    subtitle: 'AI-Powered Freelance Collaboration Platform',
    tech: [
      'Java',
      'Spring Boot',
      'Spring MVC',
      'React.js',
      'MySQL',
      'JPA/Hibernate',
      'JWT',
      'RESTful APIs',
    ],
    points: [
      'Designed and developed a full-stack backend spanning 4 core modules — authentication, projects, proposals, tasks — for 2 distinct user roles (client, freelancer), backed by a relational MySQL schema.',
      'Built a skill-and-budget-based matching algorithm in Spring Boot that scores and ranks freelancers against project requirements, replacing manual candidate browsing with ranked recommendations.',
      'Built and tested 10+ RESTful API endpoints covering authentication, project management, proposals, and task tracking; validated request/response flows and debugged integration issues using Postman.',
      'Implemented JWT-based stateless authentication and Role-Based Access Control (RBAC); integrated JPA/Hibernate across 4+ relational entities and independently deployed the React.js frontend to Netlify.',
    ],
    links: {
      demo: 'https://ornate-pie-d1d6ca.netlify.app/',
      source: 'https://github.com/Abhishek-1805/Freelancehub',
    },
  },
  {
    featured: false,
    title: 'Student Management System',
    subtitle: 'Java desktop CRUD application',
    tech: ['Java', 'JDBC', 'MySQL'],
    points: [
      'Built a Java desktop application implementing full CRUD (Create, Read, Update, Delete) operations for student records using direct JDBC connectivity to a MySQL database.',
    ],
    links: { demo: null, source: null },
  },
];

export default function Projects() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const { gsap } = ensureScrollTrigger();
    const ctx = gsap.context(() => {
      gsap.from(`.${styles.card}`, {
        opacity: 0,
        y: 50,
        duration: 0.9,
        ease: 'power3.out',
        stagger: 0.15,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="projects" ref={sectionRef} className={styles.section}>
      <div className={styles.inner}>
        <span className={styles.eyebrow}>// 03 — projects</span>
        <h2 className={styles.heading}>Selected work</h2>

        <div className={styles.list}>
          {PROJECTS.map((project) => (
            <article
              key={project.title}
              className={`${styles.card} ${
                project.featured ? styles.cardFeatured : ''
              }`}
            >
              <div className={styles.cardHead}>
                <div>
                  <h3 className={styles.cardTitle}>{project.title}</h3>
                  <p className={styles.cardSubtitle}>{project.subtitle}</p>
                </div>
                <div className={styles.cardLinks}>
                  {project.links.demo ? (
                    <a
                      href={project.links.demo}
                      target="_blank"
                      rel="noreferrer"
                      className={styles.linkButton}
                    >
                      Live Demo
                    </a>
                  ) : (
                    <span className={styles.linkPlaceholder}>Live Demo</span>
                  )}
                  {project.links.source ? (
                    <a
                      href={project.links.source}
                      target="_blank"
                      rel="noreferrer"
                      className={styles.linkButton}
                    >
                      Source Code
                    </a>
                  ) : (
                    <span className={styles.linkPlaceholder}>
                      Source Code
                    </span>
                  )}
                </div>
              </div>

              <ul className={styles.pointList}>
                {project.points.map((point) => (
                  <li key={point} className={styles.point}>
                    {point}
                  </li>
                ))}
              </ul>

              <div className={styles.techRow}>
                {project.tech.map((tech) => (
                  <span key={tech} className={styles.techChip}>
                    {tech}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
