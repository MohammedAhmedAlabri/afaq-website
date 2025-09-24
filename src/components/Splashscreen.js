'use client';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import React, { useEffect, useState } from 'react';
import Logo from '../../public/pics/logo.png';

const Splashscreen = ({ 
  children, 
  logoSrc = Logo,
  duration = 3000,
  onComplete 
}) => {
  const [isClient, setIsClient] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [showContent, setShowContent] = useState(false);
  const [mountSplash, setMountSplash] = useState(true);

  // Ensure component only renders on client
  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    if (!isClient) return;

    const timer = setTimeout(() => {
      setIsLoading(false);
      setTimeout(() => {
        setMountSplash(false); 
        setShowContent(true);
        if (onComplete) onComplete();
      }, 1000); 
    }, duration);

    return () => clearTimeout(timer);
  }, [duration, onComplete, isClient]);

  // Don't render anything until client-side
  if (!isClient) {
    return <div className="bg-black min-h-screen" />;
  }

  // Planet component
  const Planet = ({ 
    size, 
    color, 
    orbitRadius, 
    duration, 
    delay, 
    glowColor 
  }) => (
    <motion.div
      className="absolute"
      style={{
        width: orbitRadius * 2,
        height: orbitRadius * 2,
        left: '50%',
        top: '50%',
        marginLeft: -orbitRadius,
        marginTop: -orbitRadius,
      }}
      animate={{ rotate: 360 }}
      transition={{
        duration,
        repeat: Infinity,
        ease: "linear",
        delay
      }}
    >
      <motion.div
        className={`absolute rounded-full ${color} shadow-lg`}
        style={{
          width: size,
          height: size,
          top: -size / 2,
          left: orbitRadius - size / 2,
          boxShadow: `0 0 ${size / 2}px ${glowColor}, inset 0 0 ${size / 4}px rgba(255,255,255,0.3)`,
        }}
        animate={{
          scale: [1, 1.1, 1],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut",
          delay: delay + 1
        }}
      />
    </motion.div>
  );

  // Star component
  const Star = ({ delay }) => (
    <motion.div
      className="absolute w-1 h-1 bg-white rounded-full"
      style={{
        left: `${Math.random() * 100}%`,
        top: `${Math.random() * 100}%`,
      }}
      animate={{
        opacity: [0, 1, 0],
        scale: [0.5, 1, 0.5],
      }}
      transition={{
        duration: 3 + Math.random() * 2,
        repeat: Infinity,
        delay: delay,
        ease: "easeInOut",
      }}
    />
  );

  return (
    <div className="bg-black min-h-screen">
      {mountSplash && (
        <AnimatePresence mode="wait">
          {isLoading && (
            <motion.div
              key="splash"
              initial={{ opacity: 1 }}
              exit={{ 
                opacity: 0,
                scale: 0.98,
                y: -20,
              }}
              transition={{ 
                duration: 0.8,
                ease: [0.25, 0.1, 0.25, 1],
                opacity: { duration: 0.6 },
                scale: { duration: 0.8, ease: "easeOut" },
                y: { duration: 0.8, ease: "easeOut" }
              }}
              className="fixed inset-0 z-50 flex items-center justify-center bg-black overflow-hidden"
            >
              {/* Starfield Background */}
              <div className="absolute inset-0">
                {[...Array(150)].map((_, i) => (
                  <Star key={`star-${i}`} delay={Math.random() * 5} />
                ))}
              </div>

              {/* Main content container */}
              <div className="relative flex items-center justify-center">
                {/* Orbital system */}
                <div className="relative w-full h-full flex items-center justify-center">
                  {/* Planet orbits */}
                  <Planet 
                    size={20}
                    color="bg-[#A9A9A9]"
                    orbitRadius={180}
                    duration={4}
                    delay={0}
                    glowColor="rgba(128, 128, 128, 1)"
                  />
                  <Planet 
                    size={16}
                    color="bg-[#E27B58]"
                    orbitRadius={220}
                    duration={8}
                    delay={1}
                    glowColor="rgba(173, 98, 66, 1)"
                  />
                  <Planet 
                    size={14}
                    color="bg-[#48D1CC]"
                    orbitRadius={260}
                    duration={12}
                    delay={2}
                    glowColor="rgba(79, 208, 231, 1)"
                  />
                  <Planet 
                    size={18}
                    color="bg-[#FFF5B4]"
                    orbitRadius={300}
                    duration={16}
                    delay={3}
                    glowColor="rgba(250, 240, 190, 1)"
                  />
                  {/* Central logo */}
                  <motion.div
                    className="relative z-20"
                    animate={{
                      scale: [1, 1.05, 1],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                    exit={{
                      opacity: 0,
                      scale: 0.9,
                    }}
                  >
                    <Image
                      src={logoSrc}
                      alt="Logo"
                      width={200}
                      height={200}
                      className="w-48 h-48 object-contain drop-shadow-2xl filter brightness-110"
                      priority
                    />
                  </motion.div>
                </div>
              </div>

              {/* Additional floating particles */}
              {[...Array(30)].map((_, i) => (
                <motion.div
                  key={`particle-${i}`}
                  className="absolute w-0.5 h-0.5 bg-white/40 rounded-full"
                  style={{
                    left: `${Math.random() * 100}%`,
                    top: `${Math.random() * 100}%`,
                  }}
                  animate={{
                    y: [0, -30, 0],
                    opacity: [0, 0.8, 0],
                    x: [0, Math.random() * 20 - 10, 0],
                  }}
                  exit={{
                    opacity: 0,
                    y: -50,
                  }}
                  transition={{
                    duration: 4 + Math.random() * 3,
                    repeat: Infinity,
                    delay: Math.random() * 4,
                    ease: "easeInOut",
                    exit: {
                      duration: 0.8,
                      delay: Math.random() * 0.4,
                      ease: "easeOut"
                    }
                  }}
                />
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      )}

      {showContent && (
        <motion.div
          key="content"
          initial={{ 
            opacity: 0,
            y: 0,
            scale: 1,
          }}
          animate={{ 
            opacity: 1,
            y: 0,
            scale: 1,
          }}
          transition={{
            duration: 0.6,
            ease: "easeOut",
          }}
          className="min-h-screen"
        >
          {children}
        </motion.div>
      )}
    </div>
  );
};

export default Splashscreen;
