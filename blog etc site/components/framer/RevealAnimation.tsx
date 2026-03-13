"use client";

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export interface RevealAnimationProps {
  children: React.ReactNode;
  delay?: number;
  screenReveal?: boolean;
}

const RevealAnimation: React.FC<RevealAnimationProps> = ({ 
  children, 
  delay = 0,
  screenReveal = false 
}) => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const bounceTransition = {
    type: "spring",
    damping: 8,
    stiffness: 120,
    mass: 0.6,
    delay: delay,
  };

  const smoothTransition = {
    duration: 0.9,
    delay: delay,
    ease: [0.16, 1, 0.3, 1], // Custom smooth easing
  };

  return (
    <motion.div
      initial={{ 
        opacity: 0, 
        y: isMobile ? 20 : (screenReveal ? 30 : 25),
        scale: 0.95
      }}
      whileInView={{ 
        opacity: 1, 
        y: 0,
        scale: 1
      }}
      viewport={{ 
        once: true, 
        amount: isMobile ? 0.1 : 0.3,
        margin: isMobile ? "-30px" : "0px"
      }}
      transition={screenReveal ? bounceTransition : smoothTransition}
    >
      {children}
    </motion.div>
  );
};

export default RevealAnimation;