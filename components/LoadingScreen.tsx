"use client";
import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import styles from "./LoadingScreen.module.css";

const LoadingScreen = ({ onLoaded }: { onLoaded: () => void }) => {
  const [progress, setProgress] = useState(0);
  const [isHolding, setIsHolding] = useState(false);
  const [isComplete, setIsComplete] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  // Refs för ljud
  const chargeSoundRef = useRef<HTMLAudioElement | null>(null);

  const radius = 50;
  const circumference = 2 * Math.PI * radius;

  useEffect(() => {
    setIsMounted(true);
    // Skapa ljudet för laddning (lägg en diskret hum-fil i /public/sounds/charge.mp3)
    chargeSoundRef.current = new Audio("/sounds/charge.mp3");
    if (chargeSoundRef.current) {
      chargeSoundRef.current.loop = true;
      chargeSoundRef.current.volume = 0.3;
    }
  }, []);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isHolding && progress < 100) {
      // Spela ljud och höj pitch baserat på progress
      if (chargeSoundRef.current) {
        chargeSoundRef.current.play().catch(() => {});
        // Höjer hastigheten/tonläget (mellan 1.0 och 2.0)
        chargeSoundRef.current.playbackRate = 1 + (progress / 100);
      }

      interval = setInterval(() => {
        setProgress(prev => Math.min(prev + 2, 100));
      }, 20);
    } else {
      // Pausa ljudet om man släpper
      chargeSoundRef.current?.pause();
      
      interval = setInterval(() => {
        setProgress(prev => Math.max(0, prev - 3));
      }, 20);
    }
    return () => clearInterval(interval);
  }, [isHolding, progress]);

  useEffect(() => {
    if (progress === 100 && !isComplete) {
      setIsComplete(true);
      
      // Spela ett "success"-ljud
      const successSound = new Audio("/sounds/success.mp3");
      successSound.volume = 0.5;
      successSound.play().catch(() => {});

      // Stoppa bakgrundsbruset
      chargeSoundRef.current?.pause();

      setTimeout(onLoaded, 500);
    }
  }, [progress, onLoaded, isComplete]);

  if (!isMounted) return null;

  return (
    <AnimatePresence>
      {!isComplete && (
        <motion.div 
          className={styles.overlay}
          exit={{ 
            opacity: 0, 
            scale: 1.1,
            filter: "blur(20px)" 
          }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
        >
          <div className={styles.container}>
            <div 
              className={styles.holdWrapper}
              onMouseDown={() => setIsHolding(true)}
              onMouseUp={() => setIsHolding(false)}
              onMouseLeave={() => setIsHolding(false)}
              onTouchStart={() => setIsHolding(true)}
              onTouchEnd={() => setIsHolding(false)}
            >
              <svg className={styles.svgRing} width="120" height="120">
                <circle className={styles.ringBG} cx="60" cy="60" r={radius} />
                <motion.circle 
                  className={styles.ringProgress} 
                  cx="60" 
                  cy="60" 
                  r={radius}
                  strokeDasharray={circumference}
                  animate={{ 
                    strokeDashoffset: circumference - (progress / 100) * circumference,
                    stroke: progress > 80 ? "#fff" : "rgba(255, 255, 255, 0.8)"
                  }}
                  transition={{ type: "tween", ease: "linear" }}
                />
              </svg>

              <div className={`${styles.innerCircle} ${isHolding ? styles.active : ""}`}>
                <span style={{ mixBlendMode: 'difference' }}>
                  {progress > 0 ? `${Math.round(progress)}%` : "ENTER"}
                </span>
              </div>
            </div>

            <motion.p 
              className={styles.hintText}
              animate={{ 
                opacity: isHolding ? 0.8 : [0.2, 0.4, 0.2],
                y: isHolding ? -5 : 0
              }}
              transition={{ repeat: Infinity, duration: 2 }}
            >
              {isHolding ? "Initializing..." : "Hold to initialize"}
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default LoadingScreen;