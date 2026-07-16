'use client';

import { useEffect, useRef } from 'react';
import styles from './AmbientField.module.css';

/**
 * A fixed, full-viewport canvas that sits behind every section: a rich
 * field of drifting, glowing snow/dust particles (white + soft pink /
 * purple / blue tints) plus a few large floating bokeh glows. Deliberately
 * brighter and denser than a "subtle" starfield so it actually reads
 * through the section panels — it's the main ambient signature of the
 * page. Everything is pointer-events: none so it never competes with
 * content or interaction.
 */
export default function AmbientField() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 1.75);

    function resize() {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();

    const DOT_COLORS = [
      { r: 255, g: 255, b: 255 }, // white
      { r: 236, g: 72, b: 153 }, // pink
      { r: 168, g: 85, b: 247 }, // purple
      { r: 96, g: 165, b: 250 }, // blue
    ];

    const DOT_COUNT = Math.min(170, Math.floor((width * height) / 7500));
    const dots = Array.from({ length: DOT_COUNT }, () => {
      const big = Math.random() < 0.16;
      const color = DOT_COLORS[Math.random() < 0.55 ? 0 : 1 + Math.floor(Math.random() * 3)];
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        r: big ? 2.4 + Math.random() * 2.4 : 0.9 + Math.random() * 1.6,
        speedY: 0.15 + Math.random() * 0.35,
        driftX: (Math.random() - 0.5) * 0.3,
        phase: Math.random() * Math.PI * 2,
        twinkleSpeed: 0.3 + Math.random() * 0.7,
        baseAlpha: big ? 0.55 + Math.random() * 0.35 : 0.4 + Math.random() * 0.45,
        color,
        glow: big,
      };
    });

    const GLOW_COLORS = [
      'rgba(236, 72, 153, 0.22)',
      'rgba(168, 85, 247, 0.2)',
      'rgba(59, 130, 246, 0.18)',
    ];
    const glows = Array.from({ length: 6 }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 220 + Math.random() * 260,
      color: GLOW_COLORS[i % GLOW_COLORS.length],
      phase: Math.random() * Math.PI * 2,
      speed: 0.04 + Math.random() * 0.07,
      ampX: 60 + Math.random() * 90,
      ampY: 50 + Math.random() * 80,
    }));

    let rafId;
    let t = 0;

    function drawFrame() {
      ctx.clearRect(0, 0, width, height);

      // soft bokeh glows drifting slowly
      glows.forEach((g) => {
        const gx = g.x + Math.sin(t * g.speed + g.phase) * g.ampX;
        const gy = g.y + Math.cos(t * g.speed * 0.8 + g.phase) * g.ampY;
        const gradient = ctx.createRadialGradient(gx, gy, 0, gx, gy, g.r);
        gradient.addColorStop(0, g.color);
        gradient.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = gradient;
        ctx.fillRect(gx - g.r, gy - g.r, g.r * 2, g.r * 2);
      });

      // drifting / twinkling dots
      dots.forEach((d) => {
        if (!prefersReducedMotion) {
          d.y += d.speedY;
          d.x += d.driftX;
          if (d.y > height + 6) {
            d.y = -6;
            d.x = Math.random() * width;
          }
          if (d.x > width + 6) d.x = -6;
          if (d.x < -6) d.x = width + 6;
        }

        const twinkle = prefersReducedMotion
          ? 0.85
          : 0.55 + 0.45 * Math.sin(t * d.twinkleSpeed + d.phase);
        const alpha = d.baseAlpha * twinkle;
        const { r, g, b } = d.color;

        if (d.glow) {
          ctx.shadowBlur = d.r * 5;
          ctx.shadowColor = `rgba(${r}, ${g}, ${b}, ${Math.min(alpha, 0.9)})`;
        } else {
          ctx.shadowBlur = d.r * 2.2;
          ctx.shadowColor = `rgba(${r}, ${g}, ${b}, ${Math.min(alpha, 0.7)})`;
        }

        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${alpha})`;
        ctx.fill();
      });
      ctx.shadowBlur = 0;

      t += 0.016;
      rafId = requestAnimationFrame(drawFrame);
    }

    if (prefersReducedMotion) {
      drawFrame();
      cancelAnimationFrame(rafId);
    } else {
      drawFrame();
    }

    function handleResize() {
      resize();
    }
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return <canvas ref={canvasRef} className={styles.canvas} aria-hidden="true" />;
}
