import React, { useEffect, useRef } from 'react';

/**
 * Subtle, calm Cartier-inspired winter snowfall rendered BEHIND page content (z-0).
 * Keeps density, flake size, and opacity restrained so foreground UI stays crisp.
 */
export default function WinterFlurriesCanvas({ enabled = true }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    if (!enabled) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      return;
    }

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    let animationId;
    let width = window.innerWidth;
    let height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const breeze = { target: 0, current: 0, lastX: null };
    const handleMouseMove = (e) => {
      if (breeze.lastX !== null) {
        const dx = e.clientX - breeze.lastX;
        breeze.target = Math.max(-0.9, Math.min(0.9, breeze.target + dx * 0.006));
      }
      breeze.lastX = e.clientX;
    };
    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    const areaScale = Math.min(1.2, Math.max(0.6, (width * height) / 1400000));

    // Far plane: whisper-fine winter dust
    const farCount = Math.round(36 * areaScale);
    const farFlakes = Array.from({ length: farCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 0.85 + 0.55,
      vy: Math.random() * 0.26 + 0.16,
      vx: Math.random() * 0.16 + 0.05,
      phase: Math.random() * Math.PI * 2,
      swayAmp: Math.random() * 0.18 + 0.07,
      opacity: Math.random() * 0.2 + 0.14,
      warm: Math.random() < 0.15,
    }));

    // Mid plane: small, calm snow specks
    const midCount = Math.round(20 * areaScale);
    const midFlakes = Array.from({ length: midCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 1.05 + 1.0,
      vy: Math.random() * 0.42 + 0.28,
      vx: Math.random() * 0.24 + 0.1,
      phase: Math.random() * Math.PI * 2,
      swayAmp: Math.random() * 0.3 + 0.12,
      opacity: Math.random() * 0.22 + 0.22,
    }));

    // Distant soft bokeh orbs (very subtle, strictly behind elements)
    const bokehCount = Math.round(6 * areaScale);
    const bokehOrbs = Array.from({ length: bokehCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 6 + 5,
      vy: Math.random() * 0.45 + 0.3,
      vx: Math.random() * 0.25 + 0.1,
      phase: Math.random() * Math.PI * 2,
      swayAmp: Math.random() * 0.35 + 0.15,
      opacity: Math.random() * 0.06 + 0.045,
      goldHint: Math.random() < 0.3,
    }));

    let t = 0;

    const wrap = (p, pad = 16) => {
      if (p.y > height + pad) {
        p.y = -pad;
        p.x = Math.random() * width;
      }
      if (p.x > width + pad) p.x = -pad;
      if (p.x < -pad) p.x = width + pad;
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      t += 0.012;

      breeze.target *= 0.96;
      breeze.current += (breeze.target - breeze.current) * 0.04;

      for (let i = 0; i < farFlakes.length; i++) {
        const f = farFlakes[i];
        if (!prefersReducedMotion) {
          f.y += f.vy;
          f.x += f.vx + Math.sin(t + f.phase) * f.swayAmp + breeze.current * 0.2;
          wrap(f, 8);
        }
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fillStyle = f.warm
          ? `rgba(243, 217, 164, ${f.opacity})`
          : `rgba(226, 240, 255, ${f.opacity})`;
        ctx.fill();
      }

      for (let i = 0; i < midFlakes.length; i++) {
        const f = midFlakes[i];
        if (!prefersReducedMotion) {
          f.y += f.vy;
          f.x += f.vx + Math.sin(t * 1.1 + f.phase) * f.swayAmp + breeze.current * 0.45;
          wrap(f, 10);
        }
        const grad = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.r * 1.5);
        grad.addColorStop(0, `rgba(255, 255, 255, ${f.opacity})`);
        grad.addColorStop(0.6, `rgba(220, 236, 255, ${f.opacity * 0.45})`);
        grad.addColorStop(1, 'rgba(220, 236, 255, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r * 1.5, 0, Math.PI * 2);
        ctx.fill();
      }

      for (let i = 0; i < bokehOrbs.length; i++) {
        const b = bokehOrbs[i];
        if (!prefersReducedMotion) {
          b.y += b.vy;
          b.x += b.vx + Math.sin(t * 0.8 + b.phase) * b.swayAmp + breeze.current * 0.7;
          wrap(b, 20);
        }
        const grad = ctx.createRadialGradient(b.x, b.y, 0, b.x, b.y, b.r);
        if (b.goldHint) {
          grad.addColorStop(0, `rgba(243, 217, 164, ${b.opacity})`);
          grad.addColorStop(1, 'rgba(243, 217, 164, 0)');
        } else {
          grad.addColorStop(0, `rgba(224, 240, 255, ${b.opacity})`);
          grad.addColorStop(1, 'rgba(224, 240, 255, 0)');
        }
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!prefersReducedMotion) {
        animationId = requestAnimationFrame(draw);
      }
    };

    draw();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, [enabled]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 transition-opacity duration-700"
      style={{ opacity: enabled ? 1 : 0 }}
    />
  );
}
