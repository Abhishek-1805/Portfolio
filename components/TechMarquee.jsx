import styles from './TechMarquee.module.css';

const TECHS = [
  { label: 'Java', tag: 'JV', color: '#f87171' },
  { label: 'Spring Boot', tag: 'SB', color: '#4ade80' },
  { label: 'MySQL', tag: 'SQL', color: '#60a5fa' },
  { label: 'React.js', tag: 'RJ', color: '#22d3ee' },
  { label: 'JavaScript', tag: 'JS', color: '#facc15' },
  { label: 'Git', tag: 'GIT', color: '#fb923c' },
  { label: 'GitHub', tag: 'GH', color: '#e5e7eb' },
  { label: 'Maven', tag: 'MVN', color: '#c084fc' },
  { label: 'IntelliJ IDEA', tag: 'IJ', color: '#f472b6' },
];

function Track() {
  return (
    <div className={styles.track}>
      {TECHS.map((tech) => (
        <span key={tech.label} className={styles.item}>
          <span
            className={styles.tag}
            style={{ '--tag-color': tech.color }}
          >
            {tech.tag}
          </span>
          {tech.label}
        </span>
      ))}
    </div>
  );
}

export default function TechMarquee() {
  return (
    <section className={styles.section}>
      <p className={styles.eyebrow}>Technologies I work with</p>
      <div className={styles.marquee}>
        <Track />
        <Track aria-hidden="true" />
      </div>
    </section>
  );
}
