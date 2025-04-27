"use client";

import { motion, useMotionTemplate, useMotionValue, useSpring, useTransform, AnimatePresence } from "framer-motion";
import React, { useCallback, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  color: string;
  opacity: number;
  lifespan: number;
}

interface EnhancedCardProps {
  children?: React.ReactNode;
  className?: string;
  particleColors?: string[];
  particleCount?: number;
  particleSize?: number;
  borderGradient?: boolean;
  glowEffect?: boolean;
}

export function EnhancedCard({
  children,
  className,
  particleColors = ["#9E7AFF", "#FE8BBB", "#3B82F6", "#10B981"],
  particleCount = 6,
  particleSize = 8,
  borderGradient = true,
  glowEffect = true,
}: EnhancedCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isHovering, setIsHovering] = useState(false);
  
  // Mouse position
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  
  // Smoothed mouse position (with spring physics)
  const smoothX = useSpring(mouseX, { damping: 20, stiffness: 300 });
  const smoothY = useSpring(mouseY, { damping: 20, stiffness: 300 });
  
  // Rotate the card slightly based on mouse position
  const rotateX = useTransform(smoothY, [0, 300], [2, -2]);
  const rotateY = useTransform(smoothX, [0, 300], [-2, 2]);
  
  // Particles state
  const [particles, setParticles] = useState<Particle[]>([]);
  const lastParticleTime = useRef(0);
  
  // Create a new particle
  const createParticle = useCallback((x: number, y: number) => {
    const color = particleColors[Math.floor(Math.random() * particleColors.length)];
    const size = particleSize * (0.5 + Math.random() * 0.5);
    const lifespan = 800 + Math.random() * 600; // Random lifespan between 0.8-1.4s
    
    setParticles(prevParticles => [
      ...prevParticles,
      {
        id: Date.now() + Math.random(),
        x,
        y,
        size,
        color,
        opacity: 0.7,
        lifespan
      }
    ]);
  }, [particleColors, particleSize]);
  
  // Handle mouse movement
  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement> | MouseEvent) => {
      if (cardRef.current) {
        const rect = cardRef.current.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        mouseX.set(x);
        mouseY.set(y);
        
        // Create particles occasionally
        const now = Date.now();
        if (now - lastParticleTime.current > 50) { // Limit particle creation rate
          lastParticleTime.current = now;
          createParticle(x, y);
        }
      }
    },
    [mouseX, mouseY, createParticle]
  );
  
  // Update particles (reduce opacity over time and remove dead particles)
  useEffect(() => {
    if (!isHovering || particles.length === 0) return;
    
    const interval = setInterval(() => {
      setParticles(prevParticles => 
        prevParticles
          .map(p => ({
            ...p,
            opacity: p.opacity * 0.92, // Fade out
            size: p.size * 0.98, // Shrink slightly
            x: p.x + (Math.random() * 2 - 1), // Slight random movement
            y: p.y + (Math.random() * 2 - 1)
          }))
          .filter(p => p.opacity > 0.05) // Remove nearly invisible particles
      );
    }, 50);
    
    return () => clearInterval(interval);
  }, [isHovering, particles.length]);
  
  // Clean up particles when leaving
  useEffect(() => {
    if (!isHovering) {
      const timeout = setTimeout(() => {
        setParticles([]);
      }, 1000);
      return () => clearTimeout(timeout);
    }
  }, [isHovering]);
  
  // Border gradient animation
  const gradientAngle = useMotionValue(0);
  
  useEffect(() => {
    let angle = 0;
    const interval = setInterval(() => {
      angle = (angle + 1) % 360;
      gradientAngle.set(angle);
    }, 50);
    
    return () => clearInterval(interval);
  }, [gradientAngle]);
  
  // Create the gradient templates outside of the render conditions
  const borderGradientTemplate = useMotionTemplate`
    linear-gradient(${gradientAngle}deg, rgba(158, 122, 255, 0.5), rgba(254, 139, 187, 0.5), rgba(59, 130, 246, 0.5), rgba(16, 185, 129, 0.5))
  `;
  
  const glowGradientTemplate = useMotionTemplate`
    radial-gradient(circle at ${smoothX}px ${smoothY}px, rgba(255, 255, 255, 0.8) 0%, transparent 70%)
  `;
  
  return (
    <motion.div
      ref={cardRef}
      className={cn(
        "group relative rounded-2xl overflow-hidden bg-white transition-all duration-300", 
        isHovering && glowEffect ? "shadow-lg" : "shadow-md",
        className
      )}
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
      onMouseMove={handleMouseMove}
      style={{
        rotateX: isHovering ? rotateX : 0,
        rotateY: isHovering ? rotateY : 0,
        perspective: 1000,
        transformStyle: "preserve-3d",
      }}
      whileHover={{ scale: 1.01 }}
      transition={{ type: "spring", stiffness: 400, damping: 30 }}
    >
      {/* Animated border gradient */}
      {borderGradient && (
        <motion.div 
          className="absolute inset-0 rounded-2xl pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={{
            background: borderGradientTemplate,
            padding: 2,
          }}
        />
      )}
      
      {/* Inner content container */}
      <div className="absolute inset-0.5 rounded-xl bg-white z-10"></div>
      
      {/* Particles */}
      <div className="absolute inset-0 overflow-hidden rounded-2xl pointer-events-none">
        {particles.map((particle) => (
          <motion.div
            key={particle.id}
            className="absolute rounded-full pointer-events-none"
            initial={{ opacity: 0, scale: 0 }}
            animate={{ 
              opacity: particle.opacity, 
              scale: 1,
              x: particle.x - particle.size / 2,
              y: particle.y - particle.size / 2,
            }}
            exit={{ opacity: 0, scale: 0 }}
            style={{
              backgroundColor: particle.color,
              width: particle.size,
              height: particle.size,
              filter: `blur(${particle.size / 4}px)`,
              zIndex: 5,
            }}
            transition={{ duration: 0.2 }}
          />
        ))}
      </div>
      
      {/* Subtle glow effect */}
      {glowEffect && isHovering && (
        <motion.div
          className="absolute inset-0 rounded-2xl pointer-events-none z-0"
          style={{
            background: glowGradientTemplate,
            filter: "blur(20px)",
            opacity: 0.3,
          }}
        />
      )}
      
      {/* Content */}
      <div className="relative z-20">{children}</div>
    </motion.div>
  );
} 