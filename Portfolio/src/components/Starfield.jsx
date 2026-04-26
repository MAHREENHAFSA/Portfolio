// ============================================================
// FILE: src/components/Starfield.jsx
// PURPOSE: Animated star background + shooting stars using HTML Canvas
// ============================================================

import React, { useEffect, useRef } from 'react';

function Starfield() {
  // useRef gives us a reference to the <canvas> DOM element
  // so we can draw on it with JavaScript
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current; // the actual <canvas> element
    const ctx    = canvas.getContext('2d'); // 2D drawing context (the "brush")

    let stars  = [];     // will hold all star objects
    let frameId;         // stores the animation frame ID for cleanup

    // ---- RESIZE CANVAS TO FILL SCREEN ----
    const resize = () => {
      canvas.width  = window.innerWidth;
      canvas.height = window.innerHeight;
      initStars(); // re-create stars to fill the new size
    };

    // ---- CREATE STARS ----
    const initStars = () => {
      stars = []; // clear old stars
      for (let i = 0; i < 220; i++) {
        stars.push({
          x:  Math.random() * canvas.width,   // random horizontal position
          y:  Math.random() * canvas.height,  // random vertical position
          r:  Math.random() * 1.5 + 0.2,      // radius between 0.2 and 1.7
          o:  Math.random() * 0.7 + 0.1,      // base opacity between 0.1 and 0.8
          s:  Math.random() * 0.3 + 0.05,     // twinkle speed
          tw: Math.random() * Math.PI * 2,    // twinkle phase offset (random start)
        });
      }
    };

    // ---- DRAW LOOP ----
    // This runs ~60 times per second and redraws all stars
    const drawStars = () => {
      // Clear everything drawn last frame
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      stars.forEach(s => {
        // Advance the twinkle phase each frame
        s.tw += s.s * 0.02;

        // Math.sin creates a value that oscillates between -1 and 1
        // This makes the star's brightness pulse up and down
        const alpha = s.o * (0.6 + 0.4 * Math.sin(s.tw));

        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2); // draw a circle
        // 5% of stars get a cyan/blue tint; rest are white
        const hue = Math.random() > 0.95 ? '200, 100%, 90%' : '0, 0%, 100%';
        ctx.fillStyle = `hsla(${hue}, ${alpha})`;
        ctx.fill();
      });

      // Schedule next frame
      frameId = requestAnimationFrame(drawStars);
    };

    // ---- SHOOTING STARS ----
    // Periodically create a new shooting star DOM element
    let shootTimeout;
    const spawnShooter = () => {
      const el = document.createElement('div');

      // Random starting position in top half of screen
      const startX = Math.random() * window.innerWidth;
      const startY = Math.random() * window.innerHeight * 0.5;

      // Inline styles position it
      el.style.cssText = `
        position: fixed;
        width: 2px; height: 2px;
        background: white;
        border-radius: 50%;
        pointer-events: none;
        z-index: 0;
        left: ${startX}px;
        top: ${startY}px;
      `;

      document.body.appendChild(el);

      const angle = 30 + Math.random() * 20; // diagonal angle in degrees
      const dist  = 200 + Math.random() * 300; // how far it travels
      const dur   = 600 + Math.random() * 400; // how long the animation takes (ms)

      // Web Animations API — like CSS animations but in JavaScript
      el.animate(
        [
          // Start: visible white dot
          { transform: 'translate(0, 0)', opacity: 1, width: '2px', height: '2px', boxShadow: '0 0 6px 1px white' },
          // End: invisible, moved diagonally
          {
            transform: `translate(${Math.cos(angle * Math.PI / 180) * dist}px, ${Math.sin(angle * Math.PI / 180) * dist}px)`,
            opacity: 0,
            width: '1px', height: '1px',
            boxShadow: '0 0 0px 0px white',
          },
        ],
        { duration: dur, easing: 'ease-in' }
      ).onfinish = () => el.remove(); // remove from DOM when done

      // Schedule the next shooting star (random delay between 2-6 seconds)
      shootTimeout = setTimeout(spawnShooter, 2000 + Math.random() * 4000);
    };

    // ---- PARALLAX ON MOUSE MOVE ----
    // Move nebula blobs slightly based on mouse position for a 3D feel
    const handleMouseMove = (e) => {
      const mx = (e.clientX / window.innerWidth  - 0.5) * 20;
      const my = (e.clientY / window.innerHeight - 0.5) * 20;
      document.querySelectorAll('.nebula').forEach((n, i) => {
        const depth = (i + 1) * 0.5; // deeper nebulas move more
        n.style.transform = `translate(${mx * depth}px, ${my * depth}px)`;
      });
    };

    // ---- START EVERYTHING ----
    resize();
    drawStars();
    spawnShooter();
    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', handleMouseMove);

    // ---- CLEANUP on unmount ----
    return () => {
      cancelAnimationFrame(frameId);
      clearTimeout(shootTimeout);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}  // connects this element to our canvasRef
      id="starfield"
      style={{
        position: 'fixed',
        top: 0, left: 0,
        width: '100%', height: '100%',
        zIndex: 0,
        pointerEvents: 'none', // mouse clicks go through it
      }}
    />
  );
}

export default Starfield;