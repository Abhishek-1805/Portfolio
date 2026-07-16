'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import styles from './Hero.module.css';

const ROLE_WORDS = [
  'Java Developer',
  'Backend Engineer',
  'REST API Builder',
  'Problem Solver',
];

const FLOATING_SKILLS = [
  { label: 'Java', color: '#f87171', icon: 'cup' },
  { label: 'Spring Boot', color: '#4ade80', icon: 'leaf' },
  { label: 'MySQL', color: '#60a5fa', icon: 'db' },
  { label: 'React', color: '#22d3ee', icon: 'atom' },
  { label: 'Git & GitHub', color: '#fb923c', icon: 'branch' },
];

function RoleRotator() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % ROLE_WORDS.length);
    }, 2400);
    return () => clearInterval(id);
  }, []);

  return (
    <span className={styles.roleRotator}>
      <span key={index} className={styles.roleWord}>
        {ROLE_WORDS[index]}
      </span>
    </span>
  );
}

export default function Hero() {
  const heroRef = useRef(null);
  const greetingRef = useRef(null);
  const nameRef = useRef(null);
  const roleRef = useRef(null);
  const descRef = useRef(null);
  const actionsRef = useRef(null);
  const socialsRef = useRef(null);
  const visualRef = useRef(null);
  const badgesRef = useRef(null);
  const videoRef = useRef(null);

  const [isMuted, setIsMuted] = useState(true);
  const wasUnmutedRef = useRef(false);

  function toggleMute() {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setIsMuted(video.muted);
    wasUnmutedRef.current = !video.muted;
    // Some browsers require an explicit play() call right after the
    // first user-triggered unmute for the audio track to kick in.
    if (!video.muted) {
      video.play().catch(() => {});
    }
  }

  // Auto-mute when the hero scrolls out of view, auto-restore sound when
  // it scrolls back into view — only after the person has manually
  // unmuted at least once (browsers require that first real click before
  // they'll allow audio to resume without a fresh gesture).
  useEffect(() => {
    const hero = heroRef.current;
    const video = videoRef.current;
    if (!hero || !video) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) {
          if (!video.muted) {
            wasUnmutedRef.current = true;
            video.muted = true;
            setIsMuted(true);
          }
        } else if (wasUnmutedRef.current && video.muted) {
          video.muted = false;
          setIsMuted(false);
          video.play().catch(() => {});
        }
      },
      { threshold: 0.35 }
    );

    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      tl.fromTo(
        greetingRef.current,
        { opacity: 0, y: 16 },
        { opacity: 1, y: 0, duration: 0.7 }
      )
        .fromTo(
          nameRef.current,
          { opacity: 0, y: 40 },
          { opacity: 1, y: 0, duration: 0.9 },
          '-=0.4'
        )
        .fromTo(
          roleRef.current,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.7 },
          '-=0.5'
        )
        .fromTo(
          descRef.current,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.7 },
          '-=0.45'
        )
        .fromTo(
          actionsRef.current,
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.6 },
          '-=0.4'
        )
        .fromTo(
          socialsRef.current,
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.5 },
          '-=0.35'
        )
        .fromTo(
          visualRef.current,
          { opacity: 0, scale: 0.94 },
          { opacity: 1, scale: 1, duration: 1 },
          '-=0.9'
        )
        .fromTo(
          `.${styles.badge}`,
          { opacity: 0, x: 24 },
          { opacity: 1, x: 0, duration: 0.6, stagger: 0.1 },
          '-=0.6'
        );
    }, heroRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="home" ref={heroRef} className={styles.hero}>
      <div className={styles.grid}>
        <div className={styles.copy}>
          <p ref={greetingRef} className={styles.greeting}>
            Hello, I&apos;m <span className={styles.wave}>👋</span>
          </p>

          <h1 ref={nameRef} className={styles.name}>
            <span className={styles.glitterWrap}>
              Abhishek <span className={styles.nameAccent}>S</span>
              <Sparkle className={styles.sparkle1} />
              <Sparkle className={styles.sparkle2} />
              <Sparkle className={styles.sparkle3} />
            </span>
          </h1>

          <p ref={roleRef} className={styles.role}>
            <RoleRotator />
          </p>

          <p ref={descRef} className={styles.description}>
            MCA graduate (2026) building and troubleshooting RESTful backend
            services with Java, Spring Boot, and MySQL — from schema design
            to a deployed, working system.
          </p>

          <div ref={actionsRef} className={styles.actions}>
            <a href="#projects" className={styles.primaryBtn}>
              View My Work
              <ArrowIcon />
            </a>
            <a href="#contact" className={styles.secondaryBtn}>
              Contact Me
              <SendIcon />
            </a>
          </div>

          <div ref={socialsRef} className={styles.socials}>
            <a
              href="https://github.com/Abhishek-1805"
              target="_blank"
              rel="noreferrer"
              className={styles.socialBtn}
              aria-label="GitHub"
            >
              <GitHubIcon />
            </a>
            <a
              href="https://linkedin.com/"
              target="_blank"
              rel="noreferrer"
              className={styles.socialBtn}
              aria-label="LinkedIn"
            >
              <LinkedInIcon />
            </a>
            <a
              href="mailto:abhisheksivalingam@gmail.com"
              className={styles.socialBtn}
              aria-label="Email"
            >
              <MailIcon />
            </a>
            <a
              href="tel:+916369904615"
              className={styles.socialBtn}
              aria-label="Phone"
            >
              <PhoneIcon />
            </a>
          </div>
        </div>

        <div ref={visualRef} className={styles.visual}>
          <div className={styles.glow} aria-hidden="true" />

          <div className={styles.codeCard}>
            <div className={styles.codeCardHead}>
              <span className={styles.dotRed} />
              <span className={styles.dotYellow} />
              <span className={styles.dotGreen} />
            </div>
            <div className={styles.codeCardBody}>
              <span className={styles.codeIcon}>{'</>'}</span>
              <p>Code. Build.</p>
              <p>Test. Deploy.</p>
              <p>Repeat.</p>
            </div>
            <div className={styles.codeCardBar}>
              <span className={styles.codeCardProgress} />
            </div>
          </div>

          <div className={styles.portraitFrame}>
            <video
              ref={videoRef}
              className={styles.portraitVideo}
              src="/videos/hero-video.mp4"
              poster="/videos/poster.jpg"
              autoPlay
              loop
              muted
              playsInline
            />
            <button
              type="button"
              className={styles.soundToggle}
              onClick={toggleMute}
              aria-label={isMuted ? 'Unmute video' : 'Mute video'}
            >
              {isMuted ? <MuteIcon /> : <SoundIcon />}
            </button>
          </div>

          <div ref={badgesRef} className={styles.badges}>
            {FLOATING_SKILLS.map((skill, i) => (
              <span
                key={skill.label}
                className={styles.badge}
                style={{
                  '--badge-color': skill.color,
                  '--badge-delay': `${i * 0.35}s`,
                }}
              >
                <span className={styles.badgeIcon}>
                  <SkillIcon type={skill.icon} />
                </span>
                {skill.label}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* --- inline icons --- */

function Sparkle({ className }) {
  return (
    <svg
      className={className}
      width="14"
      height="14"
      viewBox="0 0 16 16"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M8 0c.4 2.8 1.2 4.6 2.4 5.6C11.6 6.6 13.4 7 16 8c-2.6 1-4.4 1.4-5.6 2.4C9.2 11.4 8.4 13.2 8 16c-.4-2.8-1.2-4.6-2.4-5.6C4.4 9.4 2.6 9 0 8c2.6-1 4.4-1.4 5.6-2.4C6.8 4.6 7.6 2.8 8 0Z" />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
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

function SendIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 16 16" fill="none">
      <path
        d="M14 2L7.5 8.5M14 2L9.5 14L7.5 8.5M14 2L2 6.5L7.5 8.5"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function GitHubIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
      <path d="M14.5 0h-13C.67 0 0 .67 0 1.49v13.02C0 15.33.67 16 1.5 16h13c.83 0 1.5-.67 1.5-1.49V1.49C16 .67 15.33 0 14.5 0ZM4.75 13.5H2.4V6h2.35v7.5ZM3.57 4.9a1.36 1.36 0 1 1 0-2.72 1.36 1.36 0 0 1 0 2.72ZM13.6 13.5h-2.35V9.85c0-.87-.02-1.99-1.21-1.99-1.22 0-1.4.95-1.4 1.93v3.71H6.29V6h2.26v1.03h.03c.31-.59 1.08-1.22 2.22-1.22 2.38 0 2.8 1.56 2.8 3.6v4.09Z" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <rect
        x="1.5"
        y="3"
        width="13"
        height="10"
        rx="1.5"
        stroke="currentColor"
        strokeWidth="1.3"
      />
      <path
        d="M2 4L8 9L14 4"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <path
        d="M4.4 1.5 6 3.9c.2.3.15.7-.1.95L4.7 6.1c.75 1.7 2.1 3.05 3.8 3.8l1.25-1.2c.25-.25.65-.3.95-.1l2.4 1.6c.35.23.4.7.1 1L11.9 13c-.4.4-1 .55-1.55.35A11.5 11.5 0 0 1 2.65 6c-.2-.55-.05-1.15.35-1.55l1.4-1.4c.3-.3-.05 0 0 0Z"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function SoundIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 16 16" fill="none">
      <path d="M2 6H4.5L8 3V13L4.5 10H2V6Z" fill="currentColor" />
      <path
        d="M10.5 5.5C11.3 6.3 11.8 7.1 11.8 8C11.8 8.9 11.3 9.7 10.5 10.5"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <path
        d="M12.3 3.5C13.6 4.8 14.3 6.4 14.3 8C14.3 9.6 13.6 11.2 12.3 12.5"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        opacity="0.6"
      />
    </svg>
  );
}

function MuteIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 16 16" fill="none">
      <path d="M2 6H4.5L8 3V13L4.5 10H2V6Z" fill="currentColor" />
      <path
        d="M10.5 6L13.5 9M13.5 6L10.5 9"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
    </svg>
  );
}

function SkillIcon({ type }) {
  switch (type) {
    case 'cup':
      return (
        <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
          <path
            d="M3 6h8v4a4 4 0 0 1-4 4h0a4 4 0 0 1-4-4V6Z"
            stroke="currentColor"
            strokeWidth="1.3"
            strokeLinejoin="round"
          />
          <path
            d="M11 7h1.2c.9 0 1.6.7 1.6 1.6v0c0 .9-.7 1.6-1.6 1.6H11"
            stroke="currentColor"
            strokeWidth="1.3"
          />
          <path
            d="M5 2.4c-.5.5-.5 1 0 1.5M8 2.4c-.5.5-.5 1 0 1.5"
            stroke="currentColor"
            strokeWidth="1.1"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'leaf':
      return (
        <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
          <path
            d="M13.5 2.5c-6 0-11 5-11 11 6 0 11-5 11-11Z"
            stroke="currentColor"
            strokeWidth="1.3"
            strokeLinejoin="round"
          />
          <path
            d="M3 13 8 8"
            stroke="currentColor"
            strokeWidth="1.3"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'db':
      return (
        <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
          <ellipse
            cx="8"
            cy="3.4"
            rx="5"
            ry="1.8"
            stroke="currentColor"
            strokeWidth="1.2"
          />
          <path
            d="M3 3.4v9.2c0 1 2.24 1.8 5 1.8s5-.8 5-1.8V3.4"
            stroke="currentColor"
            strokeWidth="1.2"
          />
          <path
            d="M3 8c0 1 2.24 1.8 5 1.8s5-.8 5-1.8"
            stroke="currentColor"
            strokeWidth="1.2"
          />
        </svg>
      );
    case 'atom':
      return (
        <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
          <circle cx="8" cy="8" r="1.5" fill="currentColor" />
          <ellipse
            cx="8"
            cy="8"
            rx="7"
            ry="2.6"
            stroke="currentColor"
            strokeWidth="1.1"
          />
          <ellipse
            cx="8"
            cy="8"
            rx="7"
            ry="2.6"
            stroke="currentColor"
            strokeWidth="1.1"
            transform="rotate(60 8 8)"
          />
          <ellipse
            cx="8"
            cy="8"
            rx="7"
            ry="2.6"
            stroke="currentColor"
            strokeWidth="1.1"
            transform="rotate(120 8 8)"
          />
        </svg>
      );
    case 'branch':
      return (
        <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
          <circle cx="4" cy="3" r="1.6" stroke="currentColor" strokeWidth="1.2" />
          <circle cx="4" cy="13" r="1.6" stroke="currentColor" strokeWidth="1.2" />
          <circle cx="12" cy="8" r="1.6" stroke="currentColor" strokeWidth="1.2" />
          <path
            d="M4 4.6v6.8M4 6c0 2 2 3.4 6.4 2.6"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
        </svg>
      );
    default:
      return null;
  }
}
