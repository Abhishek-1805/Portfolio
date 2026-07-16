'use client';

import { useEffect, useRef } from 'react';
import { ensureScrollTrigger } from './gsapConfig';
import styles from './Contact.module.css';

export default function Contact() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const { gsap } = ensureScrollTrigger();
    const ctx = gsap.context(() => {
      gsap.from(`.${styles.reveal}`, {
        opacity: 0,
        y: 24,
        duration: 0.8,
        ease: 'power3.out',
        stagger: 0.1,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="contact" ref={sectionRef} className={styles.section}>
      <div className={styles.inner}>
        <span className={`${styles.eyebrow} ${styles.reveal}`}>
          // 06 — contact
        </span>
        <h2 className={`${styles.heading} ${styles.reveal}`}>
          Let&apos;s build something
          <br />
          reliable together.
        </h2>

        <div className={`${styles.actions} ${styles.reveal}`}>
          <a
            className={styles.primaryLink}
            href="mailto:abhisheksivalingam@gmail.com"
          >
            abhisheksivalingam@gmail.com
          </a>
          <a className={styles.secondaryLink} href="tel:+916369904615">
            +91 63699 04615
          </a>
        </div>

        <div className={`${styles.meta} ${styles.reveal}`}>
          <span>Namakkal, Tamil Nadu, India</span>
          {/* Replace LinkedIn with the real profile URL. */}
          <a href="#" className={styles.metaLink}>
            LinkedIn
          </a>
          <a
            href="https://github.com/Abhishek-1805"
            target="_blank"
            rel="noreferrer"
            className={styles.metaLink}
          >
            GitHub
          </a>
        </div>

        <div className={`${styles.footerBar} ${styles.reveal}`}>
          <span>Abhishek S — Java Developer</span>
          <span>© {new Date().getFullYear()}</span>
        </div>
      </div>
    </section>
  );
}
