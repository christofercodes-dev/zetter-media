"use client";
import { useRef, useEffect } from "react";

export default function TechCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const scrollY = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let frame = 0;
    const particleCount = 450; 
    const particles: { 
      x: number; y: number; s: number; 
      speed: number; phase: number; 
      drift: number; 
    }[] = [];

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.scale(dpr, dpr);
    };

    const handleScroll = () => { scrollY.current = window.scrollY; };

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        s: Math.random() * 3 + 0.5,
        speed: Math.random() * 0.4 + 0.1,
        phase: Math.random() * Math.PI * 2,
        drift: Math.random() * 500 - 200 // Ökad drift för fylligare våg
      });
    }

    const draw = () => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      frame += 0.004;

      // Beräkna hur långt användaren har scrollat (0 till 1)
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrollProgress = Math.min(1, Math.max(0, scrollY.current / (scrollHeight || 1)));

      particles.forEach((p, i) => {
        p.x -= p.speed;
        if (p.x < -20) p.x = window.innerWidth + 20;

        const wave1 = Math.sin(p.x * 0.001 + frame) * 250;
        const wave2 = Math.sin(p.x * 0.004 - frame * 2) * 60;
        const centerY = window.innerHeight / 2;
        
        const targetY = centerY + wave1 + wave2 + p.drift;
        // Här styr du "parallax-suget" - 0.08 är en subtil och snygg nivå
        const finalY = targetY - (scrollY.current * 0.08);

        // --- DYNAMISK FÄRG-LOGIK ---
        // Hue: 210 (Blå) vid toppen -> 280 (Lila/Magenta) vid botten
        const currentHue = 210 + (scrollProgress * 70); 
        const brightness = Math.sin(frame * 2 + p.phase) * 0.5 + 0.5;
        const opacity = 0.15 + (brightness * 0.3);

        // Vi använder HSL för att få en mjuk färgövergång
        ctx.fillStyle = `hsla(${currentHue}, 80%, 60%, ${opacity})`;
        
        ctx.beginPath();
        ctx.arc(p.x, finalY, p.s, 0, Math.PI * 2);
        ctx.fill();

        // Extra "glimmer" - små vita kärnor på vissa partiklar
        if (i % 12 === 0 && brightness > 0.9) {
          ctx.fillStyle = `rgba(255, 255, 255, ${opacity * 1.2})`;
          ctx.fillRect(p.x, finalY, 1.2, 1.2);
        }
      });

      requestAnimationFrame(draw);
    };

    window.addEventListener("resize", resize);
    window.addEventListener("scroll", handleScroll, { passive: true });
    resize();
    draw();

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <canvas 
      ref={canvasRef} 
      style={{ 
        position: "fixed", 
        inset: 0, 
        zIndex: 0, 
        pointerEvents: "none",
        mixBlendMode: "screen",
        filter: "blur(0.2px) contrast(1.1)",
      }} 
    />
  );
}