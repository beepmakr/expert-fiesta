"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";
import { cn } from "@/lib/utils";

const mobile_images = [
  "/PNG/phone_1.png",
  "/PNG/phone_2.png",
  "/PNG/phone_3.png",
];

const NitroAnimation = () => {
  const screenRef = useRef(null);
  const [hasAnimated, setHasAnimated] = useState(false);
  const [scrollDirection, setScrollDirection] = useState<'up' | 'down'>('down');
  const [lastScrollY, setLastScrollY] = useState(0);

  const inScreenView = useInView(screenRef, {
    margin: "100px 0px 0px 0px",
    amount: 0.1,
  });

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const direction = currentScrollY > lastScrollY ? 'down' : 'up';
      setScrollDirection(direction);
      setLastScrollY(currentScrollY);

      // Reset animation when scrolling back to top
      if (currentScrollY < window.innerHeight) {
        setHasAnimated(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  const shouldAnimate = inScreenView && !hasAnimated && scrollDirection === 'down';

  useEffect(() => {
    if (shouldAnimate) {
      setHasAnimated(true);
    }
  }, [shouldAnimate]);

  const getRotation = (index: number) => {
    switch (index) {
      case 0:
        return 0;
      case 1:
        return 30;
      case 2:
        return -30;
      default:
        return 0;
    }
  };

  const getXAxis = (index: number) => {
    switch (index) {
      case 0:
        return 0;
      case 1:
        return 80;
      case 2:
        return -80;
      default:
        return 0;
    }
  };

  const getYAxis = (index: number) => {
    switch (index) {
      case 0:
        return 0;
      case 1:
        return -15;
      case 2:
        return -15;
      default:
        return 0;
    }
  };

  return (
    <div className="relative px-14 items-center flex justify-center" ref={screenRef}>
      {mobile_images.map((image, index) => (
        <motion.div
          key={index}
          className={cn(index != 0 && "absolute top-0")}
          initial={{ opacity: 0, y: 50, x: 0, rotate: 0, zIndex: 0 }}
          animate={
            shouldAnimate || hasAnimated
              ? {
                  opacity: 1,
                  y: getYAxis(index),
                  zIndex: 2 - index,
                  x: getXAxis(index),
                  rotate: getRotation(index),
                }
              : {
                  opacity: 0,
                  y: 50,
                  zIndex: 0,
                  x: 0,
                  rotate: 0,
                }
          }
          transition={{
            duration: 0.5,
            delay: index * 0.2,
            type: "spring",
            damping: 12,
            bounce: 0.1,
            mass: 2,
          }}
          whileHover={{
            scale: index === 0 ? 1.05 : 1,
            transition: {
              duration: 0.2,
              ease: "easeInOut",
            },
          }}
        >
          <div className="relative">
            <Image
              className={cn("h-max w-[240px]")}
              alt="Mobile phone image"
              src={image}
              width={320}
              height={640}
              priority
              draggable={false}
            />
            <motion.div
              className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-background/5 rounded-3xl"
              initial={{ opacity: 0 }}
              animate={{ 
                opacity: [0, 0.3, 0],
                y: [0, 5, 0]
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                repeatType: "reverse",
                ease: "easeInOut"
              }}
            />
          </div>
        </motion.div>
      ))}
    </div>
  );
};

export default NitroAnimation;