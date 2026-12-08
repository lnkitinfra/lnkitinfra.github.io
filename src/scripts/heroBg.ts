/**
 * Draws a subtle, modern animated web-engineering background across the hero section:
 * smooth bezier light waves, responsive grid nodes, and softly glowing vector connectors.
 */
export function initHeroBgAnimation(canvas: HTMLCanvasElement): () => void {
  const ctx = canvas.getContext('2d');
  if (!ctx) return () => {};

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let width = 0;
  let height = 0;
  let dpr = 1;
  let pointerX = 0.5;
  let pointerY = 0.5;
  let rafId = 0;

  interface NodeDot {
    xRatio: number;
    yRatio: number;
    radius: number;
    speed: number;
    phase: number;
    color: string;
  }

  // Gentle perimeter web-architecture nodes (soft opacity so headlines always stay crisp)
  const nodes: NodeDot[] = [
    { xRatio: 0.06, yRatio: 0.16, radius: 3.5, speed: 0.85, phase: 0.2, color: 'rgba(37, 99, 235, 0.45)' },
    { xRatio: 0.46, yRatio: 0.12, radius: 4, speed: 0.8, phase: 2.3, color: 'rgba(14, 165, 233, 0.45)' },
    { xRatio: 0.48, yRatio: 0.88, radius: 3.5, speed: 1.05, phase: 1.4, color: 'rgba(79, 70, 229, 0.4)' },
    { xRatio: 0.72, yRatio: 0.86, radius: 4, speed: 1.0, phase: 3.1, color: 'rgba(249, 115, 22, 0.5)' },
    { xRatio: 0.92, yRatio: 0.22, radius: 4.5, speed: 0.85, phase: 4.2, color: 'rgba(37, 99, 235, 0.45)' },
    { xRatio: 0.94, yRatio: 0.74, radius: 3.5, speed: 1.15, phase: 5.0, color: 'rgba(14, 165, 233, 0.45)' },
  ];

  const resize = () => {
    const parent = canvas.parentElement;
    width = parent?.clientWidth || window.innerWidth;
    height = parent?.clientHeight || 620;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };

  resize();
  window.addEventListener('resize', resize, { passive: true });

  const onPointerMove = (e: PointerEvent) => {
    if (reducedMotion) return;
    const rect = canvas.getBoundingClientRect();
    pointerX = (e.clientX - rect.left) / Math.max(1, width);
    pointerY = (e.clientY - rect.top) / Math.max(1, height);
  };
  window.addEventListener('pointermove', onPointerMove, { passive: true });

  const drawFrame = (now: number) => {
    const t = now * 0.001;
    ctx.clearRect(0, 0, width, height);

    // 1. Subtle parallax architectural perspective grid lines
    const shiftX = (pointerX - 0.5) * 18;
    const shiftY = (pointerY - 0.5) * 12;
    const step = width < 640 ? 44 : 58;

    ctx.strokeStyle = 'rgba(37, 99, 235, 0.055)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let x = ((shiftX % step) + step) % step; x < width; x += step) {
      ctx.moveTo(x, 0);
      ctx.lineTo(x, height);
    }
    for (let y = ((shiftY % step) + step) % step; y < height; y += step) {
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
    }
    ctx.stroke();

    // 2. Smooth flowing multi-layer bezier design ribbons
    const waves = [
      { yBase: height * 0.28, amp: 36, freq: 0.0042, speed: 0.55, color: 'rgba(37, 99, 235, 0.18)', lw: 2.2 },
      { yBase: height * 0.48, amp: 44, freq: 0.0034, speed: 0.42, color: 'rgba(79, 70, 229, 0.14)', lw: 2.4 },
      { yBase: height * 0.66, amp: 30, freq: 0.0052, speed: 0.68, color: 'rgba(14, 165, 233, 0.18)', lw: 2 },
      { yBase: height * 0.82, amp: 24, freq: 0.0046, speed: 0.48, color: 'rgba(249, 115, 22, 0.14)', lw: 1.8 },
    ];

    waves.forEach((w, idx) => {
      ctx.strokeStyle = w.color;
      ctx.lineWidth = w.lw;
      ctx.beginPath();
      for (let x = 0; x <= width; x += 18) {
        const y =
          w.yBase +
          Math.sin(x * w.freq + t * w.speed + idx * 1.1) * w.amp +
          Math.cos(x * w.freq * 0.5 - t * 0.35) * (w.amp * 0.4) +
          shiftY * (0.4 + idx * 0.15);
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    });

    // 3. Softly drifting UI coordinate nodes & faint connecting lines
    const pts = nodes.map((n) => ({
      x: n.xRatio * width + Math.sin(t * n.speed + n.phase) * 16 + shiftX * 0.6,
      y: n.yRatio * height + Math.cos(t * n.speed * 0.8 + n.phase) * 14 + shiftY * 0.6,
      radius: n.radius,
      color: n.color,
    }));

    ctx.strokeStyle = 'rgba(79, 70, 229, 0.09)';
    ctx.lineWidth = 1;
    for (let i = 0; i < pts.length; i++) {
      for (let j = i + 1; j < pts.length; j++) {
        const dx = pts[i].x - pts[j].x;
        const dy = pts[i].y - pts[j].y;
        const dist = Math.hypot(dx, dy);
        if (dist < 420) {
          ctx.beginPath();
          ctx.moveTo(pts[i].x, pts[i].y);
          ctx.lineTo(pts[j].x, pts[j].y);
          ctx.stroke();
        }
      }
    }

    pts.forEach((p, idx) => {
      // Soft halo ring
      const pulse = 1 + Math.sin(t * 2 + idx) * 0.25;
      ctx.fillStyle = p.color.includes('249') ? 'rgba(249, 115, 22, 0.12)' : 'rgba(37, 99, 235, 0.10)';
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius * 2.5 * pulse, 0, Math.PI * 2);
      ctx.fill();

      // Solid dot center
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fill();
    });

    if (!reducedMotion) {
      rafId = window.requestAnimationFrame(drawFrame);
    }
  };

  if (reducedMotion) {
    drawFrame(0);
  } else {
    rafId = window.requestAnimationFrame(drawFrame);
  }

  return () => {
    window.cancelAnimationFrame(rafId);
    window.removeEventListener('resize', resize);
    window.removeEventListener('pointermove', onPointerMove);
  };
}
