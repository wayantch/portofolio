import React, { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  color: string;
  alpha: number;
  decay: number;
}

export const CursorTrail: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const mouseRef = useRef({ x: 0, y: 0, lastX: 0, lastY: 0, isActive: false });

  useEffect(() => {
    // Only run on desktop/devices with accurate mouse cursors (ignore mobile touch screens)
    const isTouchDevice = !window.matchMedia('(pointer: fine)').matches;
    if (isTouchDevice) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let particles: Particle[] = [];
    
    // Premium Organic Matcha-Wellness Palette
    const colors = [
      'rgba(87, 96, 48, 0.45)',   // Primary matcha
      'rgba(90, 97, 74, 0.35)',   // Secondary olive
      'rgba(221, 232, 171, 0.6)',  // Light matcha cream
      'rgba(252, 255, 225, 0.7)',  // Soft warm gold highlight
    ];

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    const createParticle = (x: number, y: number, isClick = false) => {
      const angle = Math.random() * Math.PI * 2;
      const speed = isClick ? Math.random() * 3 + 1.2 : Math.random() * 0.8 + 0.2;
      
      const vx = Math.cos(angle) * speed;
      const vy = Math.sin(angle) * speed - (isClick ? 0.4 : 0.6); // slightly floats upward like tiny matcha bubbles
      const radius = isClick ? Math.random() * 4.5 + 2 : Math.random() * 5 + 2.5;
      const color = colors[Math.floor(Math.random() * colors.length)];
      const decay = isClick ? Math.random() * 0.025 + 0.015 : Math.random() * 0.018 + 0.012;

      particles.push({
        x,
        y,
        vx,
        vy,
        radius,
        color,
        alpha: 1,
        decay,
      });
    };

    const handleMouseMove = (e: MouseEvent) => {
      const mouse = mouseRef.current;
      mouse.x = e.clientX;
      mouse.y = e.clientY;

      if (!mouse.isActive) {
        mouse.lastX = mouse.x;
        mouse.lastY = mouse.y;
        mouse.isActive = true;
      }

      // Linear interpolation to make the trail look continuous even on fast swings
      const dx = mouse.x - mouse.lastX;
      const dy = mouse.y - mouse.lastY;
      const distance = Math.sqrt(dx * dx + dy * dy);

      if (distance > 3) {
        const steps = Math.min(Math.floor(distance / 5), 6);
        for (let i = 0; i < steps; i++) {
          const ratio = i / steps;
          const interpX = mouse.lastX + dx * ratio;
          const interpY = mouse.lastY + dy * ratio;
          // Add organic deviation
          createParticle(
            interpX + (Math.random() - 0.5) * 3,
            interpY + (Math.random() - 0.5) * 3
          );
        }
        mouse.lastX = mouse.x;
        mouse.lastY = mouse.y;
      }
    };

    const handleMouseDown = (e: MouseEvent) => {
      // Spawn burst of sparkling tea droplets on click!
      for (let i = 0; i < 14; i++) {
        createParticle(e.clientX, e.clientY, true);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mousedown', handleMouseDown);

    const updateAndDraw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Loop in reverse to safely splice particles
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.alpha -= p.decay;
        p.radius -= p.decay * 1.5; // shrink organically

        if (p.alpha <= 0 || p.radius <= 0) {
          particles.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        
        // Soft focus glow
        ctx.shadowBlur = 6;
        ctx.shadowColor = p.color;
        ctx.fillStyle = p.color;
        ctx.fill();
        ctx.restore();
      }

      animationFrameId = requestAnimationFrame(updateAndDraw);
    };

    updateAndDraw();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full pointer-events-none z-[9999] select-none"
    />
  );
};

export default CursorTrail;
